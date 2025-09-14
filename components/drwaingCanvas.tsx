import { useDrawingStore } from "@/store/drawBoard.store";
import { Canvas, Path } from "@shopify/react-native-skia";
import React from "react";
import { PanResponder, StyleSheet, View } from "react-native";

const DrawingCanvas = () => {
  const { paths, currentPath, addPoint, endPath, selectedColor} =
    useDrawingStore();

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderMove: (_, g) => {
      addPoint(g.moveX, g.moveY);
    },
    onPanResponderRelease: () => {
      endPath();
    },
  });

  return (
    <View style={StyleSheet.absoluteFill} {...panResponder.panHandlers}>
      {/* Canvas */}
      <Canvas style={{ flex: 1 }}>
        {paths.map((p, i) => (
          <Path
            key={i}
            path={p.points}
            color={p.color}
            style="stroke"
            strokeWidth={3}
          />
        ))}
        {currentPath ? (
          <Path
            path={currentPath}
            color={selectedColor}
            style="stroke"
            strokeWidth={3}
          />
        ) : null}
      </Canvas>
    </View>
  );
};

export default DrawingCanvas;
