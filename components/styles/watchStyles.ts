import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050505",
    alignItems: "center",
    justifyContent: "center",
  },

  watch: {
    width: 330,
    height: 430,
    backgroundColor: "#0B0F14",
    borderRadius: 55,
    padding: 18,
    borderWidth: 6,
    borderColor: "#22C55E",
    position: "relative",
    overflow: "hidden",
  },

  content: {
    flex: 1,
    paddingBottom: 78,
  },

  title: {
    color: "#F8FAFC",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },

  subtitle: {
    color: "#94A3B8",
    textAlign: "center",
    fontSize: 12,
    marginBottom: 4,
  },

  clockText: {
    color: "#22C55E",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },

  dateText: {
    color: "#64748B",
    fontSize: 10,
    textAlign: "center",
    marginBottom: 6,
  },

  dashboardGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 4,
  },

  dashboardCard: {
    width: "48%",
    height: 88,
    backgroundColor: "#111827",
    borderRadius: 20,
    padding: 8,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#1F2937",
  },

  dashboardIcon: {
    fontSize: 22,
  },

  dashboardNumber: {
    color: "#F8FAFC",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 2,
  },

  dashboardLabel: {
    color: "#94A3B8",
    fontSize: 10,
    textAlign: "center",
  },

  sensorText: {
    color: "#64748B",
    fontSize: 10,
    marginTop: 2,
    textAlign: "center",
  },

  activityButton: {
    backgroundColor: "#111827",
    padding: 15,
    borderRadius: 24,
    marginBottom: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#22C55E",
  },

  activityIcon: {
    fontSize: 30,
    marginBottom: 3,
  },

  timerCircle: {
    width: 135,
    height: 135,
    borderRadius: 67.5,
    borderWidth: 7,
    borderColor: "#22C55E",
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 8,
    backgroundColor: "#111827",
  },

  timerText: {
    color: "#F8FAFC",
    fontSize: 31,
    fontWeight: "bold",
  },

  timerLabel: {
    color: "#94A3B8",
    fontSize: 12,
  },

  saveButton: {
    backgroundColor: "#22C55E",
    padding: 10,
    borderRadius: 20,
    marginBottom: 7,
  },

  cancelButton: {
    backgroundColor: "#EF4444",
    padding: 10,
    borderRadius: 20,
  },

  backButton: {
    backgroundColor: "#0EA5E9",
    padding: 10,
    borderRadius: 20,
    marginTop: 7,
  },

  mainButton: {
    backgroundColor: "#22C55E",
    padding: 12,
    borderRadius: 22,
    marginBottom: 10,
  },

  secondaryButton: {
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#0EA5E9",
    padding: 12,
    borderRadius: 22,
    marginBottom: 10,
  },

  buttonText: {
    color: "#020617",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 13,
  },

  secondaryText: {
    color: "#E2E8F0",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 13,
  },

  scroll: {
    maxHeight: 220,
  },

  empty: {
    color: "#64748B",
    textAlign: "center",
    marginTop: 35,
  },

  recordCard: {
    backgroundColor: "#111827",
    padding: 10,
    borderRadius: 15,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#1F2937",
  },

  recordTitle: {
    color: "#F8FAFC",
    fontSize: 15,
    fontWeight: "bold",
  },

  recordText: {
    color: "#CBD5E1",
    marginTop: 2,
    fontSize: 12,
  },

  infoSteps: {
    backgroundColor: "#111827",
    padding: 9,
    borderRadius: 15,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#22C55E",
  },

  infoStepsText: {
    color: "#F8FAFC",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 13,
  },

  achievementsBox: {
    backgroundColor: "#111827",
    borderRadius: 18,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#0EA5E9",
  },

  achievementTitle: {
    color: "#F8FAFC",
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 5,
    textAlign: "center",
  },

  achievementText: {
    color: "#CBD5E1",
    fontSize: 11,
    marginBottom: 3,
  },

  chartBox: {
    height: 210,
    backgroundColor: "#111827",
    borderRadius: 22,
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-end",
  },

  barItem: {
    alignItems: "center",
  },

  bar: {
    width: 34,
    backgroundColor: "#0EA5E9",
    borderRadius: 10,
  },

  barSteps: {
    width: 34,
    backgroundColor: "#22C55E",
    borderRadius: 10,
  },

  barValue: {
    color: "#F8FAFC",
    fontSize: 10,
    marginBottom: 4,
  },

  barLabel: {
    color: "#CBD5E1",
    marginTop: 5,
    fontWeight: "bold",
    fontSize: 11,
  },

  weekChartItem: {
    marginBottom: 10,
  },

  weekDay: {
    color: "#F8FAFC",
    fontSize: 12,
    fontWeight: "bold",
  },

  weekBarBackground: {
    width: "100%",
    height: 10,
    backgroundColor: "#1F2937",
    borderRadius: 10,
    overflow: "hidden",
    marginVertical: 4,
  },

  weekBarFill: {
    height: "100%",
    backgroundColor: "#22C55E",
    borderRadius: 10,
  },

  weekTime: {
    color: "#94A3B8",
    fontSize: 11,
  },

  routineScroll: {
    maxHeight: 235,
  },

  routineCard: {
    backgroundColor: "#111827",
    borderRadius: 18,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#1F2937",
  },

  routineDay: {
    color: "#F8FAFC",
    fontSize: 15,
    fontWeight: "bold",
  },

  routineGroup: {
    color: "#22C55E",
    fontSize: 13,
    marginBottom: 5,
  },

  routineExercise: {
    color: "#CBD5E1",
    fontSize: 11,
    marginBottom: 2,
  },

  dayCard: {
    backgroundColor: "#111827",
    borderRadius: 18,
    padding: 11,
    marginBottom: 9,
    borderWidth: 1,
    borderColor: "#22C55E",
  },

  dayTitle: {
    color: "#F8FAFC",
    fontSize: 15,
    fontWeight: "bold",
  },

  daySubtitle: {
    color: "#CBD5E1",
    fontSize: 12,
    marginTop: 2,
  },

  dayTime: {
    color: "#22C55E",
    fontSize: 12,
    fontWeight: "bold",
    marginTop: 4,
  },

  timeBadge: {
    backgroundColor: "#063D2B",
    padding: 7,
    borderRadius: 15,
    marginBottom: 7,
  },

  timeBadgeText: {
    color: "#BBF7D0",
    textAlign: "center",
    fontSize: 12,
    fontWeight: "bold",
  },

  exerciseItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#111827",
    padding: 8,
    borderRadius: 14,
    marginBottom: 7,
    borderWidth: 1,
    borderColor: "#1F2937",
  },

  exerciseNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#22C55E",
    color: "#020617",
    textAlign: "center",
    lineHeight: 24,
    fontWeight: "bold",
    marginRight: 8,
  },

  exerciseText: {
    color: "#CBD5E1",
    fontSize: 11,
    flex: 1,
  },

  breathContainer: {
    height: 150,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 2,
  },

  breathCircle: {
    width: 105,
    height: 105,
    borderRadius: 52.5,
    backgroundColor: "#111827",
    borderWidth: 6,
    borderColor: "#0EA5E9",
    justifyContent: "center",
    alignItems: "center",
  },

  breathText: {
    color: "#F8FAFC",
    fontSize: 16,
    fontWeight: "bold",
  },

  breathTimer: {
    color: "#F8FAFC",
    textAlign: "center",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },

  profileScroll: {
    maxHeight: 285,
  },

  profileCard: {
    backgroundColor: "#111827",
    borderRadius: 20,
    padding: 12,
    alignItems: "center",
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#0EA5E9",
  },

  profileIcon: {
    fontSize: 30,
  },

  profileName: {
    color: "#F8FAFC",
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 3,
  },

  profileLevel: {
    color: "#22C55E",
    fontSize: 13,
    fontWeight: "bold",
  },

  summaryCard: {
    backgroundColor: "#111827",
    borderRadius: 18,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#1F2937",
  },

  summaryText: {
    color: "#CBD5E1",
    fontSize: 12,
    marginBottom: 3,
  },

  goalBox: {
    gap: 10,
  },

  goalButton: {
    backgroundColor: "#111827",
    padding: 13,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#22C55E",
    marginBottom: 8,
  },

  goalActive: {
    backgroundColor: "#22C55E",
  },

  sleepCard: {
    backgroundColor: "#111827",
    borderRadius: 24,
    padding: 18,
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 1.5,
    borderColor: "#0EA5E9",
  },

  sleepIcon: {
    fontSize: 38,
  },

  sleepHours: {
    color: "#F8FAFC",
    fontSize: 42,
    fontWeight: "bold",
    marginTop: 5,
  },

  sleepText: {
    color: "#CBD5E1",
    fontSize: 13,
  },

  sleepQuality: {
    color: "#22C55E",
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 6,
  },

  sleepTipBox: {
    backgroundColor: "#111827",
    padding: 10,
    borderRadius: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#1F2937",
  },

  sleepTipText: {
    color: "#CBD5E1",
    textAlign: "center",
    fontSize: 12,
  },

  menuBottom: {
    position: "absolute",
    bottom: 8,
    left: 16,
    right: 16,
    height: 58,
    backgroundColor: "#111827",
    borderRadius: 24,
    paddingHorizontal: 6,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#22C55E",
  },

  menuButton: {
    alignItems: "center",
    justifyContent: "center",
    width: 58,
    height: 48,
    borderRadius: 18,
  },

  activeMenu: {
    backgroundColor: "#22C55E",
  },

  menuIcon: {
    fontSize: 18,
  },

  menuText: {
    color: "#F8FAFC",
    fontSize: 9,
    fontWeight: "bold",
    marginTop: 1,
  },
});