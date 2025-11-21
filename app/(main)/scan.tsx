import { Camera, CameraView } from "expo-camera";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function ScanScreen() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isScanning, setIsScanning] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  async function handleBarcodeScanned(barcode: string) {
    if (!isScanning) return;

    setIsScanning(false);
    setLoading(true);

    try {
      const res = await fetch(
        `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
      );
      const data = await res.json();

      if (data.status === 1) {
        const product = data.product;

        router.push({
          pathname: "/(main)/add",
          params: {
            name: product.product_name || "Unknown Item",
            brand: product.brands || "",
            image: product.image_front_url || "",
            barcode,
          },
        });
      } else {
        router.push({
          pathname: "/(main)/add",
          params: {
            name: "",
            brand: "",
            image: "",
            barcode,
          },
        });
      }
    } catch (error) {
      console.log(error);
      router.push({
        pathname: "/(main)/add",
        params: { barcode },
      });
    }

    setLoading(false);
  }

  if (hasPermission === null)
    return (
      <View>
        <Text>Requesting permission...</Text>
      </View>
    );

  if (!hasPermission)
    return (
      <View>
        <Text>No camera permission</Text>
      </View>
    );

  return (
    <View style={styles.container}>
      {loading && (
        <View style={styles.loaderOverlay}>
          <ActivityIndicator size="large" color="#F3A683" />
          <Text style={styles.loaderText}>Checking product...</Text>
        </View>
      )}

      <CameraView
        style={styles.camera}
        onBarcodeScanned={({ data }) => handleBarcodeScanned(data)}
      />

      <View style={styles.overlay}>
        <Text style={styles.scanText}>Align barcode inside the frame</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1 },
  overlay: {
    position: "absolute",
    bottom: 80,
    width: "100%",
    alignItems: "center",
  },
  scanText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    textShadowColor: "#000",
    shadowOpacity: 0.3,
    textShadowOffset: { width: 0, height: 1 },
  },
  loaderOverlay: {
    position: "absolute",
    zIndex: 10,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    alignItems: "center",
  },
  loaderText: {
    color: "#fff",
    marginTop: 10,
    fontSize: 16,
  },
});
