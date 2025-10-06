import { StyleSheet, View } from "react-native";
import { Divider, Text, useTheme } from "react-native-paper";

interface SectionHeaderProps {
  title: string;
  fontsize?: number;
  flextext?: number;
  flexdivider?: number;
  marginTop?: number;
  error?: boolean;
}
const SectionHeader = ({
  title,
  fontsize,
  flextext,
  flexdivider,
  marginTop,
  error,
}: SectionHeaderProps) => {
  const theme = useTheme();

  return (
    <View style={[styles.sectionHeader, { marginTop: marginTop || 0 }]}>
      <Divider
        style={{
          borderWidth: error ? 0.8 : 0.5,
          flex: flexdivider || 0.25,
          borderColor: error ? theme.colors.error : "black",
        }}
      />
      <Text
        style={[
          styles.sectionTitle,

          {
            fontSize: fontsize || 14,
            flex: flextext || 0.4,
            color: error ? theme.colors.error : "black",
            fontWeight: error ? "800" : "600",
          },
        ]}
      >
        {title}
      </Text>
      <Divider
        style={{
          borderWidth: error ? 0.8 : 0.5,
          flex: flexdivider || 0.25,
          borderColor: error ? theme.colors.error : "black",
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  sectionHeader: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 1,
    marginHorizontal: 0,
  },

  sectionTitle: {
    textAlign: "center",
  },
  divider: {
    borderWidth: 0.5,
  },
});

export default SectionHeader;
