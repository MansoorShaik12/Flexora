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
            <View style={styles.logoWrapper}>
              <View style={styles.logoBadge}>
                <Text style={styles.logoBadgeText}>F</Text>
              </View>
              <Text style={styles.brandTitle}>
                FLEXORA<Text style={styles.brandAccent}>.</Text>
              </Text>
            </View>

            {/* Logo Image Placeholder box */}
            <View style={styles.logoImagePlaceholder}>
              <Text style={styles.placeholderLabel}>LOGO IMAGE</Text>
            </View>

            <Text style={styles.taglineText}>
              Transform Your Body, Master Your Mind
            </Text>
          </View>

          {/* Main Card Container */}
          <View style={styles.cardContainer}>
            {/* Card Heading */}
            <Text style={styles.cardHeading}>SIGN IN TO YOUR FLEXORA PORTAL.</Text>

            {/* Subheading with Key Icon */}
            <View style={styles.subheadingRow}>
              <FlexoraIcon name="key" size={14} color="#F5811E" />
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
                placeholderTextColor="#6E8A8C"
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
                  placeholderTextColor="#6E8A8C"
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
                    color="#9FB8BA"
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
    backgroundColor: "#0B2A2E",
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
    marginBottom: 24,
  },
  logoWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  logoBadge: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: "#F5811E",
    justifyContent: "center",
    alignItems: "center",
  },
  logoBadgeText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "900",
  },
  brandTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 2,
  },
  brandAccent: {
    color: "#F5811E",
  },
  logoImagePlaceholder: {
    width: 140,
    height: 40,
    backgroundColor: "#3a3a3a",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1E4C50",
    marginBottom: 8,
  },
  placeholderLabel: {
    color: "#9FB8BA",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
  },
  taglineText: {
    fontSize: 12,
    color: "#9FB8BA",
    textAlign: "center",
    letterSpacing: 0.3,
  },
  cardContainer: {
    backgroundColor: "#0F3538",
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: "#1E4C50",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  cardHeading: {
    fontSize: 15,
    fontWeight: "700",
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
    fontSize: 13,
    color: "#9FB8BA",
  },
  demoBox: {
    backgroundColor: "#153F42",
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    borderLeftWidth: 3,
    borderLeftColor: "#F5811E",
  },
  demoBoxTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: "#F5811E",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  demoBoxText: {
    fontSize: 11,
    color: "#9FB8BA",
    marginTop: 2,
  },
  demoBold: {
    color: "#FFFFFF",
    fontWeight: "600",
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
    color: "#9FB8BA",
    marginBottom: 6,
  },
  textInput: {
    backgroundColor: "#153F42",
    borderWidth: 1,
    borderColor: "#1E4C50",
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
    borderColor: "#1E4C50",
    backgroundColor: "#153F42",
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxActive: {
    backgroundColor: "#F5811E",
    borderColor: "#F5811E",
  },
  checkmark: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  checkboxLabel: {
    fontSize: 12,
    color: "#9FB8BA",
  },
  forgotText: {
    fontSize: 12,
    color: "#F5811E",
    textDecorationLine: "underline",
    fontWeight: "500",
  },
  primaryButton: {
    backgroundColor: "#F5811E",
    borderRadius: 28,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#F5811E",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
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
    color: "#9FB8BA",
  },
  footerHighlight: {
    color: "#F5811E",
    fontWeight: "600",
    textDecorationLine: "underline",
  },
  footerBullet: {
    color: "#6E8A8C",
    fontSize: 12,
  },
});