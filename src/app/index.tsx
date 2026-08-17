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
import { addUser } from "@/constants/usersStore";
import { FlexoraIcon } from "@/components/FlexoraIcons";

export default function Register() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    terms?: string;
  }>({});

  const handleRegister = () => {
    const newErrors: typeof errors = {};

    if (!name.trim()) {
      newErrors.name = "Full Name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (confirmPassword !== password) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!agreeTerms) {
      newErrors.terms = "You must agree to the Terms & Conditions";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // Save new user into global store
      addUser({
        name: name.trim(),
        email: email.trim(),
        password: password,
        role: "user",
      });

      router.push({
        pathname: "/home",
        params: { name: name.trim(), email: email.trim(), role: "user" },
      });
    }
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
          {/* Logo Header */}
          <View style={styles.logoSection}>
            <View style={styles.logoWrapper}>
              <View style={styles.logoBadge}>
                <Text style={styles.logoBadgeText}>F</Text>
              </View>
              <Text style={styles.brandTitle}>
                FLEXORA<Text style={styles.brandAccent}>.</Text>
              </Text>
            </View>

            {/* Logo Image Placeholder Box */}
            <View style={styles.logoImagePlaceholder}>
              <Text style={styles.placeholderLabel}>LOGO IMAGE</Text>
            </View>

            <Text style={styles.taglineText}>
              Transform Your Body, Master Your Mind
            </Text>
          </View>

          {/* Card Container */}
          <View style={styles.cardContainer}>
            <Text style={styles.cardHeading}>CREATE YOUR FLEXORA ACCOUNT.</Text>
            <Text style={styles.cardSubheading}>
              Start your transformation today.
            </Text>

            {/* Full Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>
                Full Name <Text style={styles.requiredStar}>*</Text>
              </Text>
              <TextInput
                placeholder="e.g. Alex Morgan"
                placeholderTextColor="#6E8A8C"
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                style={[
                  styles.textInput,
                  errors.name && styles.textInputError,
                ]}
              />
              {errors.name && (
                <Text style={styles.fieldErrorText}>{errors.name}</Text>
              )}
            </View>

            {/* Email Address */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>
                Email Address <Text style={styles.requiredStar}>*</Text>
              </Text>
              <TextInput
                placeholder="e.g. alex@flexora.com"
                placeholderTextColor="#6E8A8C"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                keyboardType="email-address"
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

            {/* Phone Number (Optional) */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Phone Number (Optional)</Text>
              <TextInput
                placeholder="e.g. +1 (555) 019-2834"
                placeholderTextColor="#6E8A8C"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                style={styles.textInput}
              />
            </View>

            {/* Password */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>
                Password <Text style={styles.requiredStar}>*</Text>
              </Text>
              <View style={styles.passwordWrapper}>
                <TextInput
                  placeholder="At least 6 characters"
                  placeholderTextColor="#6E8A8C"
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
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

            {/* Confirm Password */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>
                Confirm Password <Text style={styles.requiredStar}>*</Text>
              </Text>
              <View style={styles.passwordWrapper}>
                <TextInput
                  placeholder="Re-enter your password"
                  placeholderTextColor="#6E8A8C"
                  value={confirmPassword}
                  onChangeText={(text) => {
                    setConfirmPassword(text);
                    if (errors.confirmPassword)
                      setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                  }}
                  secureTextEntry={!showConfirmPassword}
                  style={[
                    styles.textInput,
                    styles.passwordInput,
                    errors.confirmPassword && styles.textInputError,
                  ]}
                />
                <TouchableOpacity
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={styles.eyeToggleButton}
                >
                  <FlexoraIcon
                    name={showConfirmPassword ? "eye-off" : "eye"}
                    size={16}
                    color="#9FB8BA"
                  />
                </TouchableOpacity>
              </View>
              {errors.confirmPassword && (
                <Text style={styles.fieldErrorText}>
                  {errors.confirmPassword}
                </Text>
              )}
            </View>

            {/* Terms Checkbox */}
            <View style={styles.termsWrapper}>
              <TouchableOpacity
                onPress={() => {
                  setAgreeTerms(!agreeTerms);
                  if (errors.terms) setErrors((prev) => ({ ...prev, terms: undefined }));
                }}
                style={styles.checkboxRow}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.checkbox,
                    agreeTerms && styles.checkboxActive,
                  ]}
                >
                  {agreeTerms && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={styles.termsText}>
                  I agree to the{" "}
                  <Text style={styles.termsLink}>Terms & Conditions</Text>
                </Text>
              </TouchableOpacity>
              {errors.terms && (
                <Text style={styles.fieldErrorText}>{errors.terms}</Text>
              )}
            </View>

            {/* Create Account Primary Button */}
            <TouchableOpacity
              onPress={handleRegister}
              style={styles.primaryButton}
              activeOpacity={0.8}
            >
              <Text style={styles.primaryButtonText}>Create Account</Text>
            </TouchableOpacity>
          </View>

          {/* Switch to Login Footer */}
          <TouchableOpacity
            onPress={() => router.push("/login")}
            style={styles.footerLinkWrapper}
          >
            <Text style={styles.footerText}>
              Already have an account?{" "}
              <Text style={styles.footerHighlight}>Sign In</Text>
            </Text>
          </TouchableOpacity>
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
    marginBottom: 20,
  },
  logoWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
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
    height: 36,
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
  cardSubheading: {
    fontSize: 13,
    color: "#9FB8BA",
    marginBottom: 18,
  },
  inputGroup: {
    marginBottom: 14,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#9FB8BA",
    marginBottom: 6,
  },
  requiredStar: {
    color: "#F5811E",
  },
  textInput: {
    backgroundColor: "#153F42",
    borderWidth: 1,
    borderColor: "#1E4C50",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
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
  termsWrapper: {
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
  termsText: {
    fontSize: 12,
    color: "#9FB8BA",
  },
  termsLink: {
    color: "#F5811E",
    textDecorationLine: "underline",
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
  footerLinkWrapper: {
    marginTop: 20,
    alignItems: "center",
  },
  footerText: {
    fontSize: 13,
    color: "#9FB8BA",
  },
  footerHighlight: {
    color: "#F5811E",
    fontWeight: "700",
    textDecorationLine: "underline",
  },
});