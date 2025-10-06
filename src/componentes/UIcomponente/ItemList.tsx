import React, { useRef } from "react";
import { Animated, Easing, View } from "react-native";
import { Card, List, Text } from "react-native-paper";
import SwipeableRow from "./Swipeable";

interface ItemListProps {
  onPress?: () => void;
  onLongPress?: () => void;
  onDelete: () => void;
  isDeleting: boolean;
  title: string;
  label: string;
  subTitle?: string;
  subLabel?: string;
  subTitle2?: string;
  subLabel2?: string;
  leftIcon: () => React.ReactNode;
}

export default function ItemList({
  onPress,
  onLongPress,
  onDelete,
  isDeleting,
  title,
  label,
  subTitle,
  subLabel,
  subTitle2,
  subLabel2,
  leftIcon,
}: ItemListProps) {
  const pressProgress = useRef(new Animated.Value(0)).current;

  // Animación al mantener presionado
  const startPressAnimation = () => {
    Animated.timing(pressProgress, {
      toValue: 1,
      duration: 500,
      easing: Easing.linear,
      useNativeDriver: true, // Cambiado a true para mejor performance
    }).start();
  };

  // Animación al soltar
  const resetPressAnimation = () => {
    Animated.timing(pressProgress, {
      toValue: 0,
      duration: 300,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  };

  // Manejador combinado para long press
  const handleLongPress = () => {
    onLongPress?.();
    resetPressAnimation();
  };

  // Interpolación para escala
  const animatedScale = pressProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.96],
  });

  // Interpolación para opacidad (en lugar de color de fondo)
  const animatedOpacity = pressProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.9],
  });

  return (
    <Animated.View
      style={{
        transform: [{ scale: animatedScale }],
        opacity: animatedOpacity,
        borderRadius: 8,
        alignItems: "center",
      }}
    >
      <SwipeableRow
        onLongPress={handleLongPress}
        onPress={onPress}
        onDelete={onDelete}
        isDeleting={isDeleting}
        onPressIn={startPressAnimation}
        onPressOut={resetPressAnimation}
        delayLongPress={500}
      >
        <Card
          style={{
            borderRadius: 8,
            borderColor: "tomato",
            backgroundColor: "white",
            width: "98%",
            alignSelf: "center",
            borderWidth: 1,
          }}
        >
          <List.Section style={{ marginVertical: 4 }}>
            <List.Item
              title={
                <Text>
                  <Text variant="bodyMedium">{title}</Text>
                  <Text variant="titleSmall">{label}</Text>
                </Text>
              }
              description={
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    width: "90%",
                  }}
                >
                  <Text>
                    <Text variant="bodyMedium">{subTitle || null}</Text>
                    <Text variant="titleSmall">{subLabel || null}</Text>
                  </Text>
                  <Text style={{ marginRight: -20 }}>
                    <Text variant="bodyMedium">{subTitle2 || null}</Text>
                    <Text variant="titleSmall">{subLabel2 || null}</Text>
                  </Text>
                </View>
              }
              left={leftIcon}
            />
          </List.Section>
        </Card>
      </SwipeableRow>
    </Animated.View>
  );
}
