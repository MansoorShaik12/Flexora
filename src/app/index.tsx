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

            {/* Tagline */}
            <Text style={styles.taglineText}>
              Elite Transformation & Mindset Architecture
            </Text>
          </View>

          {/* Card Container */}
          <View style={styles.cardContainer}>
            <Text style={styles.cardHeading}>CREATE YOUR FLEXORA BLACK ACCOUNT</Text>
            <Text style={styles.cardSubheading}>
              Join the premier private fitness experience.
            </Text>

            {/* Full Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>
                Full Name <Text style={styles.requiredStar}>*</Text>
              </Text>
              <TextInput
                placeholder="e.g. Alex Morgan"
                placeholderTextColor="#7E7767"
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
                placeholderTextColor="#7E7767"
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
                placeholderTextColor="#7E7767"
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
                  placeholderTextColor="#7E7767"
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
                    color="#D4AF37"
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
                  placeholderTextColor="#7E7767"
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
                    color="#D4AF37"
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
  cardSubheading: {
    fontSize: 12,
    color: "#C5BFB0",
    marginBottom: 18,
  },
  inputGroup: {
    marginBottom: 14,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#E0D5B7",
    marginBottom: 6,
  },
  requiredStar: {
    color: "#D4AF37",
  },
  textInput: {
    backgroundColor: "#161616",
    borderWidth: 1,
    borderColor: "#2E2718",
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
  termsText: {
    fontSize: 12,
    color: "#C5BFB0",
  },
  termsLink: {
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
  footerLinkWrapper: {
    marginTop: 20,
    alignItems: "center",
  },
  footerText: {
    fontSize: 13,
    color: "#C5BFB0",
  },
  footerHighlight: {
    color: "#D4AF37",
    fontWeight: "700",
    textDecorationLine: "underline",
  },
});