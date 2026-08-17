import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { findUserByEmail } from "@/constants/usersStore";
import { FlexoraIcon } from "@/components/FlexoraIcons";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
    general?: string;
  }>({});

  const handleLogin = () => {
    const newErrors: typeof errors = {};
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      newErrors.email = "Flexora Client ID / Email is required";
    }

    if (!password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    if (!cleanEmail || !password) return;

    // Check for Hardcoded Admin Credentials
    if (
      (cleanEmail === "admin" || cleanEmail === "admin@app.com") &&
      password === "admin123"
    ) {
      router.push({
        pathname: "/home",
        params: { name: "Admin", email: "admin@app.com", role: "admin" },
      });
      return;
    }

    // Check against registered/hardcoded normal users store
    const user = findUserByEmail(cleanEmail);
    if (user) {
      if (user.password && user.password !== password) {
        setErrors({ general: "Incorrect password. Please try again." });
        return;
      }

      router.push({
        pathname: "/home",
        params: { name: user.name, email: user.email, role: user.role },
      });
      return;
    }

    // If user typed any normal email that isn't admin
    if (/\S+@\S+\.\S+/.test(cleanEmail)) {
      router.push({
        pathname: "/home",
        params: {
          name: cleanEmail.split("@")[0],
          email: cleanEmail,
          role: "user",
        },
      });
      return;
    }

    setErrors({
      general:
        "Invalid credentials. Try 'admin' / 'admin123' or register a new user account.",
    });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.screenBackground}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.mobileContainer}>
          {/* Logo & Tagline Header */}
          <View style={styles.logoSection}>
            <View style={styles.logoImageContainer}>
              <Image
                source={require("@/assets/images/logo.png")}
                style={styles.logoImage}
                resizeMode="contain"
              />
            </View>
            <View style={styles.logoWrapper}>
              <Text style={styles.brandTitle}>
                FLEXORA <Text style={styles.brandAccent}>BLACK</Text>
                <Text style={styles.brandDot}>.</Text>
              </Text>
            </View>

            {/* Founder & Head Coach Styled Subtitle */}
            <View style={styles.founderSection}>
              <View style={styles.founderLine} />
              <View style={styles.founderCard}>
                <Text style={styles.founderRole}>FOUNDER & HEAD COACH</Text>
                <Text style={styles.founderName}>Mohammed Sufiyan Zabi</Text>
              </View>
              <View style={styles.founderLine} />
            </View>

            <Text style={styles.taglineText}>
              Elite Transformation & Mindset Architecture
            </Text>
          </View>

          {/* Main Card Container */}
          <View style={styles.cardContainer}>
            {/* Card Heading */}
            <Text style={styles.cardHeading}>SIGN IN TO YOUR FLEXORA PORTAL</Text>

            {/* Subheading with Key Icon */}
            <View style={styles.subheadingRow}>
              <FlexoraIcon name="key" size={14} color="#D4AF37" />
              <Text style={styles.cardSubheading}>Welcome back, Client.</Text>
            </View>

            {/* Quick Demo Credentials Box */}
            <View style={styles.demoBox}>
              <Text style={styles.demoBoxTitle}>💡 DEMO CREDENTIALS</Text>
              <Text style={styles.demoBoxText}>
                • <Text style={styles.demoBold}>Admin Portal:</Text> admin / admin123
              </Text>
              <Text style={styles.demoBoxText}>
                • <Text style={styles.demoBold}>Client Portal:</Text> john@example.com / user123
              </Text>
            </View>

            {/* General Error Alert */}
            {errors.general && (
              <View style={styles.errorAlert}>
                <Text style={styles.errorAlertText}>{errors.general}</Text>
              </View>
            )}

            {/* Client ID / Email Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Flexora Client ID / Email</Text>
              <TextInput
                placeholder="Enter client ID or email"
                placeholderTextColor="#7E7767"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email || errors.general) setErrors({});
                }}
                autoCapitalize="none"
                style={[
                  styles.textInput,
                  errors.email && styles.textInputError,
                ]}
              />
              {errors.email && (
                <Text style={styles.fieldErrorText}>{errors.email}</Text>
              )}
            </View>

            {/* Password Input */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Password</Text>
              <View style={styles.passwordWrapper}>
                <TextInput
                  placeholder="Enter password"
                  placeholderTextColor="#7E7767"
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    if (errors.password || errors.general) setErrors({});
                  }}
                  secureTextEntry={!showPassword}
                  style={[
                    styles.textInput,
                    styles.passwordInput,
                    errors.password && styles.textInputError,
                  ]}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeToggleButton}
                >
                  <FlexoraIcon
                    name={showPassword ? "eye-off" : "eye"}
                    size={16}
                    color="#D4AF37"
                  />
                </TouchableOpacity>
              </View>
              {errors.password && (
                <Text style={styles.fieldErrorText}>{errors.password}</Text>
              )}
            </View>

            {/* Remember Me & Forgot Password Row */}
            <View style={styles.optionsRow}>
              <TouchableOpacity
                onPress={() => setRememberMe(!rememberMe)}
                style={styles.checkboxRow}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.checkbox,
                    rememberMe && styles.checkboxActive,
                  ]}
                >
                  {rememberMe && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={styles.checkboxLabel}>Remember Me</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => {}}>
                <Text style={styles.forgotText}>Forgot Password?</Text>
              </TouchableOpacity>
            </View>

            {/* Primary Pill Button */}
            <TouchableOpacity
              onPress={handleLogin}
              style={styles.primaryButton}
              activeOpacity={0.8}
            >
              <Text style={styles.primaryButtonText}>Sign In</Text>
            </TouchableOpacity>
          </View>

          {/* Footer Links */}
          <View style={styles.footerRow}>
            <TouchableOpacity onPress={() => router.push("/")}>
              <Text style={styles.footerLink}>
                Not a client yet? <Text style={styles.footerHighlight}>Create Account</Text>
              </Text>
            </TouchableOpacity>
            <Text style={styles.footerBullet}>•</Text>
            <TouchableOpacity onPress={() => {}}>
              <Text style={styles.footerLink}>Need help logging in?</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screenBackground: {
    flex: 1,
    backgroundColor: "#000000",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 32,
    paddingHorizontal: 20,
  },
  mobileContainer: {
    width: "100%",
    maxWidth: 390,
    alignItems: "stretch",
  },
  logoSection: {
    alignItems: "center",
    marginBottom: 20,
  },
  logoWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 8,
  },
  logoImageContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#0D0D0D",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#D4AF37",
    shadowColor: "#D4AF37",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
    marginBottom: 10,
    overflow: "hidden",
  },
  logoImage: {
    width: 76,
    height: 76,
    borderRadius: 38,
  },
  brandTitle: {
    fontSize: 24,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: 3,
  },
  brandAccent: {
    color: "#D4AF37",
  },
  brandDot: {
    color: "#FFD700",
  },
  founderSection: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
    width: "100%",
    justifyContent: "center",
    gap: 8,
  },
  founderLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#332A15",
  },
  founderCard: {
    backgroundColor: "#12100A",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#D4AF3755",
    alignItems: "center",
    shadowColor: "#D4AF37",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  founderRole: {
    color: "#D4AF37",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  founderName: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.5,
    marginTop: 1,
  },
  taglineText: {
    fontSize: 11,
    color: "#C5BFB0",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  cardContainer: {
    backgroundColor: "#0D0D0D",
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: "#2E2718",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 16,
    elevation: 8,
  },
  cardHeading: {
    fontSize: 14,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    marginBottom: 4,
  },
  subheadingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 16,
  },
  cardSubheading: {
    fontSize: 12,
    color: "#C5BFB0",
  },
  demoBox: {
    backgroundColor: "#15130A",
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    borderLeftWidth: 3,
    borderLeftColor: "#D4AF37",
    borderWidth: 1,
    borderColor: "#332A15",
  },
  demoBoxTitle: {
    fontSize: 11,
    fontWeight: "800",
    color: "#D4AF37",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  demoBoxText: {
    fontSize: 11,
    color: "#C5BFB0",
    marginTop: 2,
  },
  demoBold: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  errorAlert: {
    backgroundColor: "rgba(239, 68, 68, 0.15)",
    borderWidth: 1,
    borderColor: "#ef4444",
    borderRadius: 10,
    padding: 10,
    marginBottom: 16,
  },
  errorAlertText: {
    color: "#fca5a5",
    fontSize: 12,
    textAlign: "center",
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#E0D5B7",
    marginBottom: 6,
  },
  textInput: {
    backgroundColor: "#161616",
    borderWidth: 1,
    borderColor: "#2E2718",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: "#FFFFFF",
  },
  passwordWrapper: {
    position: "relative",
    justifyContent: "center",
  },
  passwordInput: {
    paddingRight: 45,
  },
  eyeToggleButton: {
    position: "absolute",
    right: 14,
    height: "100%",
    justifyContent: "center",
  },
  textInputError: {
    borderColor: "#ef4444",
  },
  fieldErrorText: {
    color: "#fca5a5",
    fontSize: 11,
    marginTop: 4,
  },
  optionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#D4AF3788",
    backgroundColor: "#161616",
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxActive: {
    backgroundColor: "#D4AF37",
    borderColor: "#D4AF37",
  },
  checkmark: {
    color: "#000000",
    fontSize: 12,
    fontWeight: "bold",
  },
  checkboxLabel: {
    fontSize: 12,
    color: "#C5BFB0",
  },
  forgotText: {
    fontSize: 12,
    color: "#D4AF37",
    textDecorationLine: "underline",
    fontWeight: "600",
  },
  primaryButton: {
    backgroundColor: "#D4AF37",
    borderRadius: 28,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#D4AF37",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 4,
  },
  primaryButtonText: {
    color: "#000000",
    fontSize: 15,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    marginTop: 24,
  },
  footerLink: {
    fontSize: 12,
    color: "#C5BFB0",
  },
  footerHighlight: {
    color: "#D4AF37",
    fontWeight: "700",
    textDecorationLine: "underline",
  },
  footerBullet: {
    color: "#4A4230",
    fontSize: 12,
  },
});