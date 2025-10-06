import { StyleSheet, TouchableOpacity, View } from "react-native";
import { Divider, Text } from "react-native-paper";
import AntDesign from "@expo/vector-icons/AntDesign";

const ExpandableItem = ({
  label,
  expanded,
  onToggle,
  children,
}: {
  label: string;
  expanded: boolean;
  onToggle: () => void;
  children?: React.ReactNode;
}) => (
  <TouchableOpacity onPress={onToggle} >
    <View style={styles.expandableContainer}>
      <View style={styles.expandableHeader}>
        <Text style={styles.expandableLabel}>{label}</Text>
        <AntDesign
          name={expanded ? "caretdown" : "caretup"}
          size={24}
          color="tomato"
        />
      </View>
      <Divider style={styles.divider} />
      {expanded && children}
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  expandableContainer: {
    width: "95%",
    alignSelf: "center",
    marginBottom: 10,
  },
  expandableHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 2,
  },
  expandableLabel: {
    fontSize: 14,
  },
  divider: {
    flex: 0.3,
    borderWidth: 0.5,
    borderColor: "tomato"
  },
});

export default ExpandableItem;
