import { makeStyles } from "@rn-vui/themed"
import { groupTitleGap } from "@app/rne-theme/tokens"

export const useSharedStepStyles = makeStyles(({ colors }) => ({
  section: {
    gap: groupTitleGap,
  },
  sectionTitle: {
    color: colors.textOnBackground,
    fontSize: 14,
    fontFamily: "Source Sans Pro",
    fontWeight: "400",
    lineHeight: 20,
  },
  settingsGroupContainer: {
    marginTop: 0,
    borderRadius: 8,
  },
  dividerStyle: {
    marginHorizontal: 22,
  },
}))
