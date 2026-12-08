using System;
using MarioKartAnalyzer.Services;
using Xunit;

namespace MarioKart.Tests
{
    // Tests target the current PerformanceService API, not the earlier
    // four-category prototype. Future-feature helpers are tested separately.
    public class PerformanceServiceTests
    {
        private readonly PerformanceService _service = new PerformanceService();

        // Online finishing position.
        [Theory]
        [InlineData(1, 100)]
        [InlineData(2, 90)]
        [InlineData(3, 80)]
        [InlineData(4, 70)]
        [InlineData(5, 60)]
        [InlineData(6, 50)]
        [InlineData(7, 40)]
        [InlineData(8, 30)]
        [InlineData(9, 20)]
        [InlineData(10, 10)]
        [InlineData(11, 5)]
        [InlineData(12, 0)]
        public void RaceResult_ValidPosition_ReturnsExpectedScore(int position, double expected)
        {
            Assert.Equal(expected, _service.CalculateRaceResultScore(position));
        }

        [Theory]
        [InlineData(0)]
        [InlineData(-1)]
        [InlineData(13)]
        [InlineData(100)]
        public void RaceResult_InvalidPosition_Throws(int position)
        {
            var exception = Assert.Throws<ArgumentOutOfRangeException>(
                () => _service.CalculateRaceResultScore(position));
            Assert.Equal("finishingPosition", exception.ParamName);
        }

        // Future-feature category helpers.
        [Fact]
        public void RouteScore_UsesThreeWeightedInputs()
        {
            // 80*.55 + 60*.25 + 100*.20 = 79.
            Assert.Equal(79.0, _service.CalculateRouteScore(80, 60, 100), 6);
        }

        [Fact]
        public void RouteScore_ClampsEachInput()
        {
            // 100*.55 + 0*.25 + 100*.20 = 75.
            Assert.Equal(75.0, _service.CalculateRouteScore(150, -20, 200), 6);
        }

        [Fact]
        public void OnlineItemScore_UsesOffenseDefenseStrategyAndAvoidance()
        {
            // 80*.25 + 60*.25 + 50*.20 + 100*.30 = 75.
            Assert.Equal(75.0, _service.CalculateOnlineItemScore(80, 60, 50, 100), 6);
        }

        [Fact]
        public void OnlineItemScore_ClampsEachInput()
        {
            // 100*.25 + 0*.25 + 100*.20 + 0*.30 = 45.
            Assert.Equal(45.0, _service.CalculateOnlineItemScore(120, -5, 101, -1), 6);
        }

        [Fact]
        public void MushroomScore_UsesShortcutAndTimingWeights()
        {
            // 80*.70 + 50*.30 = 71.
            Assert.Equal(71.0, _service.CalculateMushroomScore(80, 50), 6);
        }

        [Fact]
        public void MushroomScore_ClampsEachInput()
        {
            Assert.Equal(70.0, _service.CalculateMushroomScore(200, -20), 6);
        }

        [Fact]
        public void DriftScore_UsesSixtyFortyWeighting()
        {
            // 80*.60 + 50*.40 = 68.
            Assert.Equal(68.0, _service.CalculateDriftScore(80, 50), 6);
        }

        [Fact]
        public void DriftScore_ClampsEachInput()
        {
            Assert.Equal(60.0, _service.CalculateDriftScore(150, -5), 6);
        }

        [Fact]
        public void BuildScore_UsesFourWeightedStats()
        {
            // 80*.30 + 70*.30 + 90*.25 + 100*.15 = 82.5.
            Assert.Equal(82.5, _service.CalculateBuildScore(80, 70, 90, 100), 6);
        }

        [Fact]
        public void BuildScore_ClampsEachInput()
        {
            // 100*.30 + 0*.30 + 100*.25 + 0*.15 = 55.
            Assert.Equal(55.0, _service.CalculateBuildScore(120, -2, 150, -1), 6);
        }

        // Coin score: averageCoins is 0 through 10, NOT 0 through 100.
        [Theory]
        [InlineData(0, 0)]
        [InlineData(1, 10)]
        [InlineData(5, 50)]
        [InlineData(7.95, 79.5)]
        [InlineData(10, 100)]
        public void CoinScore_ValidAverageCoins_ReturnsPercent(double averageCoins, double expected)
        {
            Assert.Equal(expected, _service.CalculateCoinScore(averageCoins), 6);
        }

        [Fact]
        public void CoinScore_InvalidAverageCoins_Throws()
        {
            Assert.Throws<ArgumentOutOfRangeException>(() => _service.CalculateCoinScore(-0.1));
            Assert.Throws<ArgumentOutOfRangeException>(() => _service.CalculateCoinScore(10.1));
            Assert.Throws<ArgumentOutOfRangeException>(() => _service.CalculateCoinScore(double.NaN));
            Assert.Throws<ArgumentOutOfRangeException>(() => _service.CalculateCoinScore(double.PositiveInfinity));
            Assert.Throws<ArgumentOutOfRangeException>(() => _service.CalculateCoinScore(double.NegativeInfinity));
        }

        [Fact]
        public void CoinManagement_NoLossData_UsesBaseScoreWithoutInventingLosses()
        {
            var result = _service.CalculateCoinManagementScore(8, null, null);
            Assert.Equal(80.0, result.BaseScore, 6);
            Assert.Equal(0.0, result.LossPenalty, 6);
            Assert.Equal(80.0, result.FinalScore, 6);
            Assert.False(result.LossDataAvailable);
        }

        [Fact]
        public void CoinManagement_PartialLossData_IsMarkedUnavailable()
        {
            var result = _service.CalculateCoinManagementScore(8, 2, null);
            Assert.False(result.LossDataAvailable);
            Assert.Equal(0.0, result.LossPenalty, 6);
            Assert.Equal(80.0, result.FinalScore, 6);
        }

        [Fact]
        public void CoinManagement_ZeroKnownLosses_AreAvailableWithoutPenalty()
        {
            var result = _service.CalculateCoinManagementScore(8, 0, 0);
            Assert.True(result.LossDataAvailable);
            Assert.Equal(80.0, result.FinalScore, 6);
        }

        [Fact]
        public void CoinManagement_AppliesCandidatePenalties()
        {
            // Base 80; two strong losses * 3 and one capped * 1 => 73.
            var result = _service.CalculateCoinManagementScore(8, 2, 1);
            Assert.True(result.LossDataAvailable);
            Assert.Equal(80.0, result.BaseScore, 6);
            Assert.Equal(7.0, result.LossPenalty, 6);
            Assert.Equal(73.0, result.FinalScore, 6);
        }

        [Fact]
        public void CoinManagement_CapsMaximumPenalty()
        {
            var result = _service.CalculateCoinManagementScore(8, 20, 20);
            Assert.Equal(15.0, result.LossPenalty, 6);
            Assert.Equal(65.0, result.FinalScore, 6);
        }

        [Fact]
        public void CoinManagement_FinalScoreCannotGoBelowZero()
        {
            var result = _service.CalculateCoinManagementScore(0, 10, 0);
            Assert.Equal(15.0, result.LossPenalty, 6);
            Assert.Equal(0.0, result.FinalScore, 6);
        }

        [Fact]
        public void CoinManagement_RejectsNegativeCandidateCounts()
        {
            Assert.Throws<ArgumentOutOfRangeException>(
                () => _service.CalculateCoinManagementScore(7, -1, 0));
            Assert.Throws<ArgumentOutOfRangeException>(
                () => _service.CalculateCoinManagementScore(7, 0, -1));
        }

        [Fact]
        public void CoinManagement_RejectsInvalidPenaltyConfiguration()
        {
            _service.StrongLossPenaltyPoints = -1;
            Assert.Throws<InvalidOperationException>(
                () => _service.CalculateCoinManagementScore(8, 1, 0));

            _service.StrongLossPenaltyPoints = 3;
            _service.MaximumLossPenalty = double.PositiveInfinity;
            Assert.Throws<InvalidOperationException>(
                () => _service.CalculateCoinManagementScore(8, 1, 0));
        }

        // Only flying laps (lap 2 and lap 3) affect consistency.
        [Fact]
        public void LapConsistency_EqualFlyingLaps_ArePerfect()
        {
            Assert.Equal(100.0, _service.CalculateLapConsistencyScore(40, 32, 32), 6);
        }

        [Fact]
        public void LapConsistency_IgnoresStandingStartLap()
        {
            double first = _service.CalculateLapConsistencyScore(35, 32, 33);
            double second = _service.CalculateLapConsistencyScore(150, 32, 33);
            Assert.Equal(first, second, 6);
        }

        [Fact]
        public void LapConsistency_PenalizesDifferenceBetweenFlyingLaps()
        {
            // Flying laps 32 and 34 => average 33; gap 2/33.
            double expected = 100.0 - ((2.0 / 33.0) * 100.0) * 5.0;
            Assert.Equal(expected, _service.CalculateLapConsistencyScore(35, 32, 34), 6);
        }

        [Fact]
        public void LapConsistency_ScoreIsClampedToZero()
        {
            Assert.Equal(0.0, _service.CalculateLapConsistencyScore(35, 1, 100), 6);
        }

        [Fact]
        public void LapConsistency_RejectsNonpositiveOrNonfiniteLapTimes()
        {
            Assert.Throws<ArgumentOutOfRangeException>(
                () => _service.CalculateLapConsistencyScore(0, 32, 33));
            Assert.Throws<ArgumentOutOfRangeException>(
                () => _service.CalculateLapConsistencyScore(35, -1, 33));
            Assert.Throws<ArgumentOutOfRangeException>(
                () => _service.CalculateLapConsistencyScore(35, 32, double.NaN));
            Assert.Throws<ArgumentOutOfRangeException>(
                () => _service.CalculateLapConsistencyScore(double.PositiveInfinity, 32, 33));
        }

        // Overall online multiplayer score (future-feature model).
        [Fact]
        public void OnlineOverall_PerfectCategories_Returns100()
        {
            Assert.Equal(100, _service.CalculateOnlineMultiplayerScore(100, 100, 100, 100, 100, 100, 100));
        }

        [Fact]
        public void OnlineOverall_AllZeroCategories_Returns0()
        {
            Assert.Equal(0, _service.CalculateOnlineMultiplayerScore(0, 0, 0, 0, 0, 0, 0));
        }

        [Fact]
        public void OnlineOverall_UsesCurrentSevenCategoryWeights()
        {
            // 100*.10 + 80*.25 + 60*.20 + 40*.15 + 20*.20 + 0*.05 + 100*.05 = 57.
            Assert.Equal(57, _service.CalculateOnlineMultiplayerScore(100, 80, 60, 40, 20, 0, 100));
        }

        [Fact]
        public void OnlineOverall_ClampsCategoryInputs()
        {
            // race=100 contributes 10; route=0; item=100 contributes 20; others zero.
            Assert.Equal(30, _service.CalculateOnlineMultiplayerScore(200, -10, 150, -1, 0, 0, 0));
        }

        // Current Time Trial score combines ONLY coin management and lap performance.
        [Fact]
        public void TimeTrialOverall_PerfectCategories_Returns100()
        {
            Assert.Equal(100, _service.CalculateTimeTrialOverallScore(100, 100));
        }

        [Fact]
        public void TimeTrialOverall_ZeroCategories_Returns0()
        {
            Assert.Equal(0, _service.CalculateTimeTrialOverallScore(0, 0));
        }

        [Fact]
        public void TimeTrialOverall_NormalizesActiveWeights()
        {
            // (coin 60*.15 + lap 90*.30)/(.15+.30) = 80.
            Assert.Equal(80, _service.CalculateTimeTrialOverallScore(60, 90));
        }

        [Fact]
        public void TimeTrialOverall_LapPerformanceCountsTwiceAsMuchAsCoins()
        {
            Assert.Equal(67, _service.CalculateTimeTrialOverallScore(0, 100));
            Assert.Equal(33, _service.CalculateTimeTrialOverallScore(100, 0));
        }

        [Fact]
        public void TimeTrialOverall_ClampsCategoryInputs()
        {
            Assert.Equal(33, _service.CalculateTimeTrialOverallScore(200, -20));
        }

        [Fact]
        public void TimeTrialOverall_RejectsInvalidWeights()
        {
            _service.TrialCoinWeight = 0;
            _service.TrialLapWeight = 0;
            Assert.Throws<InvalidOperationException>(
                () => _service.CalculateTimeTrialOverallScore(80, 80));

            _service.TrialCoinWeight = -0.1;
            _service.TrialLapWeight = 0.3;
            Assert.Throws<InvalidOperationException>(
                () => _service.CalculateTimeTrialOverallScore(80, 80));
        }

        // Human-readable classification boundaries.
        [Theory]
        [InlineData(100, "Elite")]
        [InlineData(90, "Elite")]
        [InlineData(89, "Great")]
        [InlineData(80, "Great")]
        [InlineData(79, "Good")]
        [InlineData(70, "Good")]
        [InlineData(69, "Average")]
        [InlineData(60, "Average")]
        [InlineData(59, "Below Average")]
        [InlineData(50, "Below Average")]
        [InlineData(49, "Poor")]
        [InlineData(0, "Poor")]
        public void Classification_ReturnsExpectedLabel(int score, string expected)
        {
            Assert.Equal(expected, _service.ClassifyPerformance(score));
        }

        [Fact]
        public void TimeTrialOverall_AndClassification_WorkTogether()
        {
            int score = _service.CalculateTimeTrialOverallScore(60, 90);
            Assert.Equal(80, score);
            Assert.Equal("Great", _service.ClassifyPerformance(score));
        }
    }
}
