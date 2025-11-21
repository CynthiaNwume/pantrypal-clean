// app/welcome.tsx
// -----------------------------------------------------
// This is the main welcome screen displayed after splash.
// Shows a Pinterest-style collage of food images along with
// Apple/Google login buttons and email signup.
// Clean white background + warm peach accents.
// -----------------------------------------------------

import { useRouter } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// Importing collage images
import React from 'react';
import img1 from "../assets/images/welcome/img_1.jpg";
import img2 from '../assets/images/welcome/img_2.jpg';
import img3 from '../assets/images/welcome/img_3.jpg';
import img4 from '../assets/images/welcome/img_4.jpg';
import img5 from '../assets/images/welcome/img_5.jpg';
import img6 from '../assets/images/welcome/img_6.jpg';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <ScrollView 
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* CENTERED COLLAGE WRAPPER */}
      <View style={styles.collageWrapper}>
        <View style={styles.collageContainer}>
          <View style={styles.column}>
            <Image source={img1} style={styles.imgLarge} />
            <Image source={img2} style={styles.imgSmall} />
          </View>
  
          <View style={styles.column}>
            <Image source={img3} style={styles.imgSmall} />
            <Image source={img4} style={styles.imgLarge} />
          </View>
  
          <View style={styles.column}>
            <Image source={img5} style={styles.imgMedium} />
            <Image source={img6} style={styles.imgSmall} />
          </View>
        </View>
      </View>
  
      {/* TEXT SECTION */}
      <Text style={styles.title}>Welcome to Pantry Pal</Text>
      <Text style={styles.subtitle}>
        Your personal kitchen assistant for smarter cooking.
      </Text>
  
      {/* AUTH BUTTONS */}
      <TouchableOpacity style={styles.appleButton}>
        <Text style={styles.appleText}>Continue with Apple</Text>
      </TouchableOpacity>
  
      <TouchableOpacity style={styles.googleButton}>
        <Text style={styles.googleText}>Continue with Google</Text>
      </TouchableOpacity>
  
      <TouchableOpacity
        onPress={() => router.push("/(auth)/signup")}
        style={styles.emailSignup}
      >
        <Text style={styles.emailSignupText}>Sign up with email</Text>
      </TouchableOpacity>
  
      <TouchableOpacity onPress={() => router.push("/(auth)/login")}>
        <Text style={styles.loginText}>
          Already have an account? Log in
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
  

const IMAGE_RADIUS = 18; // rounded soft corners

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingBottom: 60,
    paddingTop: 20,            // gentle top spacing
    backgroundColor: "#fff",
    justifyContent: "center",  // vertically center content
    alignItems: "center",      // horizontally center content
  }
  ,

  collageWrapper: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 35,
  },
  
  collageContainer: {
    flexDirection: 'row',
    gap: 10,
  },

  column: {
    flexDirection: 'column',
    gap: 10
  },

  imgLarge: {
    width: 110,
    height: 150,
    borderRadius: IMAGE_RADIUS
  },
  imgMedium: {
    width: 110,
    height: 130,
    borderRadius: IMAGE_RADIUS
  },
  imgSmall: {
    width: 110,
    height: 100,
    borderRadius: IMAGE_RADIUS
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A1A',
    marginTop: 10,
    marginBottom: 8,
    textAlign: 'center'
  },

  subtitle: {
    fontSize: 15,
    color: '#555',
    textAlign: 'center',
    width: '80%',
    marginBottom: 25
  },

  appleButton: {
    backgroundColor: '#000',
    width: '85%',
    paddingVertical: 14,
    borderRadius: 28,
    alignItems: 'center',
    marginBottom: 12
  },
  appleText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600'
  },

  googleButton: {
    borderColor: '#ddd',
    borderWidth: 1,
    width: '85%',
    paddingVertical: 14,
    borderRadius: 28,
    alignItems: 'center',
    marginBottom: 12
  },
  googleText: {
    color: '#222',
    fontSize: 16,
    fontWeight: '600'
  },

  emailSignup: {
    marginTop: 6,
    marginBottom: 10
  },
  emailSignupText: {
    color: '#F3A683',
    fontSize: 16,
    fontWeight: '700'
  },

  loginText: {
    color: '#888',
    marginTop: 6,
    fontSize: 14,
    textAlign: 'center'
  }
});
