import { useRef, useState } from "react";
import { Pressable, View, Animated, Easing, Image } from "react-native";
import { Icon, Text } from "react-native-paper";
import SwipeableRow from "./Swipeable";
import { VariantProp } from "react-native-paper/lib/typescript/components/Typography/types";

interface ItemsProps {
  isDeleting?: boolean;
  icon?: string | number | { uri: string };
  onLongPress?: () => void;
  onDelete?: () => void;
  title: string;
  children?: React.ReactNode;
  textVariant?: VariantProp<never>;
}

const Items = ({
  isDeleting,
  icon,
  title,
  onLongPress,
  onDelete = () => {},
  children,
  textVariant = "bodyMedium",
}: ItemsProps) => {
  const [expanded, setExpanded] = useState(false);
  const pressProgress = useRef(new Animated.Value(0)).current;

  // Animación al mantener presionado
  const startPressAnimation = () => {
    Animated.timing(pressProgress, {
      toValue: 1,
      duration: 500, // Duración del long press
      easing: Easing.linear,
      useNativeDriver: false, // Necesario para animar backgroundColor
    }).start();
  };

  // Animación al soltar
  const resetPressAnimation = () => {
    Animated.timing(pressProgress, {
      toValue: 0,
      duration: 300,
      easing: Easing.out(Easing.quad),
      useNativeDriver: false,
    }).start();
  };

  // Manejador combinado para long press
  const handleLongPress = () => {
    onLongPress?.();
    resetPressAnimation();
  };

  // Interpolación del color de fondo
  const animatedBackground = pressProgress.interpolate({
    inputRange: [0, 0, 1],
    outputRange: ["transparent", "rgba(255, 99, 71, 0.25)", "tomato"],
  });

  // Interpolación para escala (opcional)
  const animatedScale = pressProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.96],
  });

  const expandirChildren = () => {
    if (expanded) {
      setExpanded(false);
    } else {
      setExpanded(true);
    }
  };

  return (
    <Animated.View
      style={{
        transform: [{ scale: animatedScale }],
        width: "95%",
        alignSelf: "center",
        marginVertical: 1,
      }}
    >
      <SwipeableRow
        onDelete={() => {
          onDelete();
        }}
        size={24}
        isDeleting={isDeleting}
      >
        <Pressable
          onPress={expandirChildren}
          onPressIn={startPressAnimation}
          onPressOut={resetPressAnimation}
          onLongPress={handleLongPress}
          delayLongPress={500}
        >
          <Animated.View
            style={[
              {
                flexDirection: "row",
                justifyContent: "space-between",
                gap: 5,
                padding: 8,
                borderRadius: 6,
                backgroundColor: animatedBackground,
              },
            ]}
          >
            <View
              style={{ alignItems: "center", flexDirection: "row", gap: 10 }}
            >
              {typeof icon === "number" ||
              (typeof icon === "object" && icon !== null && "uri" in icon) ? (
                <Image source={icon as any} style={{ width: 18, height: 18 }} />
              ) : (
                <Icon source={icon || "star"} size={16} color="red" />
              )}
              <Text variant= {textVariant} style={{ textAlign: "left", width: "95%" }}>
                {title}
              </Text>
            </View>
            {expanded && children}
          </Animated.View>
        </Pressable>
      </SwipeableRow>
    </Animated.View>
  );
};

export default Items;
