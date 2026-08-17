import { FlexoraIcon } from "@/components/FlexoraIcons";
import { ProgressRing } from "@/components/ProgressRing";
import { getUsers, removeUser, UserAccount } from "@/constants/usersStore";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
} from "react-native";

type TabType = "dashboard" | "calendar" | "progress" | "notifications" | "settings";

export default function Home() {
  const params = useLocalSearchParams<{ name?: string; email?: string; role?: string }>();
  const router = useRouter();

  const role = params.role || "user";
  const userName = params.name || (role === "admin" ? "Admin" : "Alex Morgan");
  const userEmail = params.email || (role === "admin" ? "admin@app.com" : "alex@flexora.com");

  // State for active tab in Client Portal
  const [activeTab, setActiveTab] = useState<TabType>("dashboard");

  // Admin users state management
  const [usersList, setUsersList] = useState<UserAccount[]>(getUsers());
  const [searchQuery, setSearchQuery] = useState("");

  // Interactive state for water tracking
  const [waterGlasses, setWaterGlasses] = useState(4);

  // Interactive state for check-in form
  const [checkInWeight, setCheckInWeight] = useState("174.5");
  const [sleepQuality, setSleepQuality] = useState("8/10 (Good)");
  const [stressLevel, setStressLevel] = useState("Low");
  const [digestionRating, setDigestionRating] = useState("Excellent");
  const [checkInSubmitted, setCheckInSubmitted] = useState(false);

  // Interactive state for chat with Founder & Head Coach Mohammed Sufiyan Zabi
  const [chatMessages, setChatMessages] = useState([
    {
      id: "1",
      sender: "Mohammed Sufiyan Zabi",
      text: "Hey Alex! Great job hitting your target yesterday. Make sure to stay hydrated and prioritize your recovery session today.",
      time: "6:35 PM",
      isVoice: false,
    },
    {
      id: "2",
      sender: "Mohammed Sufiyan Zabi",
      text: "Voice message",
      time: "6:36 PM",
      isVoice: true,
      duration: "0:48",
    },
  ]);
  const [messageInput, setMessageInput] = useState("");

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;
    setChatMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: userName,
        text: messageInput.trim(),
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        isVoice: false,
      },
    ]);
    setMessageInput("");
  };

  const handleDeleteUser = (id: string) => {
    removeUser(id);
    setUsersList(getUsers());
  };

  const filteredUsers = usersList.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const normalUsersCount = usersList.filter((u) => u.role === "user").length;

  // -------------------------------------------------------------
  // ADMIN PORTAL VIEW (Preserving Admin Logic & Styled with Flexora Black & Gold)
  // -------------------------------------------------------------
  if (role === "admin") {
    return (
      <View style={styles.screenBackground}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.mobileContainer}>
            {/* Header Banner */}
            <View style={styles.adminHeader}>
              <View>
                <View style={styles.brandBadgeSmall}>
                  <Text style={styles.brandBadgeSmallText}>FLEXORA BLACK</Text>
                </View>
                <View style={styles.adminTitleRow}>
                  <FlexoraIcon name="shield" size={20} color="#D4AF37" />
                  <Text style={styles.adminTitle}>Admin Portal</Text>
                </View>
                <Text style={styles.adminSubtitle}>
                  Logged in as <Text style={styles.highlightText}>{userName}</Text> ({userEmail})
                </Text>
                <Text style={styles.founderMiniText}>
                  Founder & Head Coach: <Text style={{ color: "#D4AF37", fontWeight: "700" }}>Mohammed Sufiyan Zabi</Text>
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => router.replace("/login")}
                style={styles.logoutButtonSmall}
              >
                <Text style={styles.logoutButtonText}>Log Out</Text>
              </TouchableOpacity>
            </View>

            {/* Stats Row */}
            <View style={styles.statsRow}>
              <View style={[styles.statCard, { borderLeftColor: "#D4AF37" }]}>
                <Text style={styles.statLabel}>TOTAL USERS</Text>
                <Text style={[styles.statValue, { color: "#D4AF37" }]}>
                  {usersList.length}
                </Text>
              </View>

              <View style={[styles.statCard, { borderLeftColor: "#FFD700" }]}>
                <Text style={styles.statLabel}>CLIENT USERS</Text>
                <Text style={[styles.statValue, { color: "#FFD700" }]}>
                  {normalUsersCount}
                </Text>
              </View>

              <View style={[styles.statCard, { borderLeftColor: "#C5A059" }]}>
                <Text style={styles.statLabel}>ADMINS</Text>
                <Text style={[styles.statValue, { color: "#C5A059" }]}>
                  {usersList.length - normalUsersCount}
                </Text>
              </View>
            </View>

            {/* Users Management Section */}
            <View style={styles.cardContainer}>
              <Text style={styles.cardSectionLabel}>SYSTEM USERS MANAGEMENT</Text>
              <Text style={styles.cardTitle}>
                Registered Accounts ({filteredUsers.length})
              </Text>

              {/* Search Input */}
              <View style={styles.searchWrapper}>
                <TextInput
                  placeholder="Search user by name, email or role..."
                  placeholderTextColor="#7E7767"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  style={styles.searchInput}
                />
              </View>

              {/* User List */}
              {filteredUsers.map((item) => (
                <View
                  key={item.id}
                  style={[
                    styles.userCardItem,
                    item.role === "admin" && styles.userCardAdmin,
                  ]}
                >
                  <View style={styles.userCardHeader}>
                    <View style={styles.userCardLeft}>
                      <View
                        style={[
                          styles.userAvatarSmall,
                          { backgroundColor: item.role === "admin" ? "#D4AF37" : "#1A1A1A" },
                        ]}
                      >
                        <Text style={[styles.userAvatarText, item.role === "admin" && { color: "#000000" }]}>
                          {item.name.charAt(0).toUpperCase()}
                        </Text>
                      </View>
                      <View>
                        <Text style={styles.userCardName}>{item.name}</Text>
                        <Text style={styles.userCardEmail}>{item.email}</Text>
                      </View>
                    </View>

                    {/* Role Badge */}
                    <View
                      style={[
                        styles.roleBadge,
                        {
                          backgroundColor:
                            item.role === "admin" ? "rgba(212, 175, 55, 0.2)" : "rgba(255, 255, 255, 0.08)",
                          borderColor: item.role === "admin" ? "#D4AF37" : "#332A15",
                          borderWidth: 1,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.roleBadgeText,
                          { color: item.role === "admin" ? "#D4AF37" : "#C5BFB0" },
                        ]}
                      >
                        {item.role.toUpperCase()}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.userCardFooter}>
                    <Text style={styles.userMetaText}>
                      Joined: <Text style={styles.userMetaVal}>{item.joinedDate}</Text>
                    </Text>

                    {item.role === "user" && (
                      <>
                        <Text style={styles.userMetaText}>
                          Orders: <Text style={styles.userMetaVal}>{item.ordersCount}</Text>
                        </Text>
                        <Text style={styles.userMetaText}>
                          Spent: <Text style={{ color: "#D4AF37", fontWeight: "700" }}>{item.totalSpent}</Text>
                        </Text>
                        <TouchableOpacity
                          onPress={() => handleDeleteUser(item.id)}
                          style={styles.removeUserBtn}
                        >
                          <Text style={styles.removeUserText}>Remove</Text>
                        </TouchableOpacity>
                      </>
                    )}
                  </View>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }

  // -------------------------------------------------------------
  // CLIENT PORTAL (Black & Gold Theme + Founder Branding + Notifications & Payment Details)
  // -------------------------------------------------------------
  return (
    <View style={styles.screenBackground}>
      <ScrollView
        contentContainerStyle={styles.scrollContentWithNav}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.mobileContainer}>
          {/* Top Brand & Founder Subtitle Banner (Visible on all tabs) */}
          <View style={styles.topBrandHeader}>
            <View style={styles.topBrandRow}>
              <View style={styles.topLogoContainer}>
                <Image
                  source={require("@/assets/images/logo.png")}
                  style={styles.topLogoImage}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.brandTitleText}>
                FLEXORA <Text style={styles.brandAccentGold}>BLACK</Text>
              </Text>
            </View>
            <View style={styles.founderHeaderBadge}>
              <Text style={styles.founderHeaderRole}>FOUNDER & HEAD COACH: </Text>
              <Text style={styles.founderHeaderName}>Mohammed Sufiyan Zabi</Text>
            </View>
          </View>

          {/* ========================================================= */}
          {/* TAB 1: DAILY DASHBOARD & WORKOUT HUB                      */}
          {/* ========================================================= */}
          {activeTab === "dashboard" && (
            <>
              {/* Top Greeting Bar */}
              <View style={styles.topBar}>
                <View>
                  <Text style={styles.greetingTitle}>Welcome back, {userName.split(" ")[0]}.</Text>
                  <Text style={styles.memberTag}>Flexora Black VIP Member</Text>
                </View>

                <View style={styles.topBarIcons}>
                  <TouchableOpacity
                    onPress={() => setActiveTab("notifications")}
                    style={styles.iconButton}
                  >
                    <FlexoraIcon name="bell" size={18} color="#D4AF37" />
                    <View style={styles.notificationDot} />
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => setActiveTab("settings")}
                    style={styles.iconButton}
                  >
                    <FlexoraIcon name="gear" size={18} color="#D4AF37" />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Daily Streak Chip Row */}
              <View style={styles.streakRow}>
                <View style={styles.streakChip}>
                  <FlexoraIcon name="flame" size={16} color="#D4AF37" />
                  <Text style={styles.streakNumber}>34</Text>
                  <Text style={styles.streakLabel}>Day Streak</Text>
                </View>
              </View>

              {/* CARD 1 — Today's Workout */}
              <View style={styles.cardContainer}>
                <Text style={styles.cardSectionLabel}>TODAY'S WORKOUT</Text>

                <View style={styles.workoutRow}>
                  <View style={styles.workoutDetails}>
                    <Text style={styles.workoutTitle}>PUSH DAY A</Text>
                    <Text style={styles.workoutMeta}>45 min | Chest, Delts, Triceps</Text>

                    <TouchableOpacity style={styles.primaryPillBtn} activeOpacity={0.8}>
                      <Text style={styles.primaryPillBtnText}>Start Session</Text>
                    </TouchableOpacity>
                  </View>

                  {/* Workout Placeholder Box */}
                  <View style={styles.workoutImagePlaceholder}>
                    <FlexoraIcon name="dumbbell" size={24} color="#D4AF37" />
                    <Text style={styles.placeholderLabel}>WORKOUT PHOTO</Text>
                  </View>
                </View>

                {/* Carousel Pagination Dots */}
                <View style={styles.paginationRow}>
                  <View style={[styles.dot, styles.dotActive]} />
                  <View style={styles.dot} />
                  <View style={styles.dot} />
                </View>
              </View>

              {/* Two-Column Grid Row */}
              <View style={styles.twoColumnGrid}>
                {/* Left Card — Daily Nutrition */}
                <View style={[styles.cardContainer, styles.gridColumn]}>
                  <Text style={styles.cardSectionLabel}>DAILY NUTRITION</Text>

                  {/* 2x2 Circular Progress Rings Grid */}
                  <View style={styles.macroGrid}>
                    <ProgressRing
                      label="Calories"
                      value="1,850"
                      target="2,400"
                      color="#D4AF37"
                      percentage={77}
                    />
                    <ProgressRing
                      label="Protein"
                      value="140g"
                      target="180g"
                      color="#FFD700"
                      percentage={78}
                    />
                    <ProgressRing
                      label="Carbs"
                      value="210g"
                      target="250g"
                      color="#C5A059"
                      percentage={84}
                    />
                    <ProgressRing
                      label="Fats"
                      value="55g"
                      target="70g"
                      color="#E5D392"
                      percentage={78}
                    />
                  </View>

                  {/* Water Tracker */}
                  <View style={styles.waterTrackerRow}>
                    <TouchableOpacity
                      onPress={() => setWaterGlasses((prev) => (prev < 8 ? prev + 1 : 1))}
                      style={styles.waterBtn}
                    >
                      <FlexoraIcon name="water-drop" size={16} color="#D4AF37" />
                      <Text style={styles.waterText}>{waterGlasses}/8 glasses</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Right Card — Exercise Form References */}
                <View style={[styles.cardContainer, styles.gridColumn]}>
                  <Text style={styles.cardSectionLabel}>EXERCISE FORM REFERENCES</Text>

                  {/* Placeholder Box for Video/GIF */}
                  <View style={styles.gifPlaceholderBox}>
                    <FlexoraIcon name="play" size={24} color="#D4AF37" />
                    <Text style={styles.placeholderLabel}>GIF / DEMO VIDEO</Text>
                  </View>

                  <Text style={styles.cardFootnote}>
                    Video/GIF demo attached to common movement flaw.
                  </Text>
                </View>
              </View>

              {/* Card — Weekly Activity */}
              <View style={styles.cardContainer}>
                <Text style={styles.cardSectionLabel}>WEEKLY ACTIVITY</Text>

                <View style={styles.weeklyDaysRow}>
                  {[
                    { day: "S", active: true, height: 35 },
                    { day: "M", active: true, height: 50 },
                    { day: "T", active: true, height: 40 },
                    { day: "W", active: true, height: 45 },
                    { day: "Th", active: true, height: 55 },
                    { day: "F", active: false, height: 15 },
                    { day: "Sa", active: false, height: 15 },
                  ].map((item, index) => (
                    <View key={index} style={styles.dayCol}>
                      <View style={styles.barTrack}>
                        <View
                          style={[
                            styles.barFill,
                            {
                              height: `${item.height}%`,
                              backgroundColor: item.active ? "#D4AF37" : "#1A1A1A",
                            },
                          ]}
                        />
                      </View>
                      <Text
                        style={[
                          styles.dayInitialText,
                          item.active && { color: "#D4AF37", fontWeight: "700" },
                        ]}
                      >
                        {item.day}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>

              {/* Card — Coach Announcements */}
              <View style={styles.cardContainer}>
                <Text style={styles.cardSectionLabel}>HEAD COACH ANNOUNCEMENTS</Text>
                <View style={styles.announcementContent}>
                  <View style={styles.announcementHeader}>
                    <Text style={styles.announcementAuthor}>Mohammed Sufiyan Zabi</Text>
                    <Text style={styles.announcementBadge}>Founder & Head Coach</Text>
                  </View>
                  <Text style={styles.announcementText}>
                    "Consistency over intensity. Make sure your check-in numbers and weekly logs are submitted before Friday 6:00 PM. Let's conquer the week."
                  </Text>
                </View>
              </View>
            </>
          )}

          {/* ========================================================= */}
          {/* TAB 2: CALENDAR HUB                                       */}
          {/* ========================================================= */}
          {activeTab === "calendar" && (
            <View style={styles.cardContainer}>
              <Text style={styles.cardSectionLabel}>WORKOUT SCHEDULE & HISTORY</Text>
              <Text style={styles.cardTitle}>My Fitness Calendar</Text>

              <View style={styles.calendarSimBox}>
                <Text style={styles.calendarMonthTitle}>AUGUST 2026</Text>
                <View style={styles.calendarGridSim}>
                  {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                    <View
                      key={day}
                      style={[
                        styles.calDayBox,
                        (day === 3 || day === 5 || day === 7 || day === 10 || day === 12 || day === 14) && styles.calDayCompleted,
                        day === 17 && styles.calDayToday,
                      ]}
                    >
                      <Text style={[styles.calDayText, (day === 3 || day === 5 || day === 7 || day === 10 || day === 12 || day === 14) && { color: "#000000", fontWeight: "800" }]}>
                        {day}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          )}

          {/* ========================================================= */}
          {/* TAB 3: NUTRITION & PROGRESS HUB                           */}
          {/* ========================================================= */}
          {activeTab === "progress" && (
            <>
              {/* Top Title Bar */}
              <View style={styles.topHeaderTitleRow}>
                <Text style={styles.headerTitleText}>NUTRITION & PROGRESS OVERVIEW</Text>
              </View>

              {/* CARD 1 — Meal Plan & Diet Breakdown */}
              <View style={styles.cardContainer}>
                <Text style={styles.cardSectionLabel}>MEAL PLAN & DIET BREAKDOWN</Text>

                {[
                  {
                    name: "Meal 1 - OATS & WHEY",
                    calories: "600 kcal",
                    portion: "Portion size 75g Oats + 1 Scoop Whey",
                    alternative: "Alternative: Egg Whites & Toast for flexibility",
                  },
                  {
                    name: "Meal 2 - CHICKEN & RICE",
                    calories: "550 kcal",
                    portion: "Portion size 180g Grilled Chicken + 150g Jasmine Rice",
                    alternative: "Alternative: Turkey Breast & Sweet Potato",
                  },
                  {
                    name: "Meal 3 - GREEK YOGURT BOWL",
                    calories: "350 kcal",
                    portion: "Portion size 200g Greek Yogurt + Berries + Almonds",
                    alternative: "Alternative: Cottage Cheese & Honey",
                  },
                  {
                    name: "Meal 4 - SALMON & ASPARAGUS",
                    calories: "580 kcal",
                    portion: "Portion size 200g Baked Salmon + Greens",
                    alternative: "Alternative: White Fish & Olive Oil",
                  },
                  {
                    name: "Meal 5 - CASEIN & PEANUT BUTTER",
                    calories: "300 kcal",
                    portion: "Portion size 1 Scoop Casein + 20g Peanut Butter",
                    alternative: "Alternative: Egg White Protein Shake",
                  },
                ].map((meal, index, arr) => (
                  <View key={index}>
                    <View style={styles.mealRow}>
                      <View style={styles.mealMainInfo}>
                        <Text style={styles.mealName}>{meal.name}</Text>
                        <Text style={styles.mealPortion}>{meal.portion}</Text>
                        <Text style={styles.mealAlternative}>{meal.alternative}</Text>
                      </View>
                      <Text style={styles.mealCalories}>{meal.calories}</Text>
                    </View>
                    {index < arr.length - 1 && <View style={styles.divider} />}
                  </View>
                ))}
              </View>

              {/* CARD 2 — Progress Analytics */}
              <View style={styles.cardContainer}>
                <Text style={styles.cardSectionLabel}>PROGRESS ANALYTICS</Text>

                {/* Sub-section: Weight Graph */}
                <Text style={styles.subSectionTitle}>Weight Graph</Text>

                {/* Graph Visualization */}
                <View style={styles.chartPlaceholderBox}>
                  <View style={styles.graphLinesContainer}>
                    <View style={[styles.graphLine, { bottom: "40%", height: 2, backgroundColor: "#D4AF37" }]} />
                    <View style={[styles.graphPoint, { left: "10%", bottom: "25%" }]} />
                    <View style={[styles.graphPoint, { left: "30%", bottom: "35%" }]} />
                    <View style={[styles.graphPoint, { left: "50%", bottom: "50%" }]} />
                    <View style={[styles.graphPoint, { left: "70%", bottom: "60%" }]} />
                    <View style={[styles.graphPoint, { left: "90%", bottom: "75%" }]} />
                  </View>
                  <Text style={styles.placeholderLabel}>WEIGHT GRAPH (175 lbs → 168 lbs)</Text>
                </View>

                {/* Month Labels below chart */}
                <View style={styles.monthLabelsRow}>
                  {["Jan", "Feb", "Mar", "Apr", "May"].map((m, i) => (
                    <Text key={i} style={styles.monthLabelText}>{m}</Text>
                  ))}
                </View>

                {/* Sub-section: Body Measurement Tracker */}
                <Text style={[styles.subSectionTitle, { marginTop: 18 }]}>
                  Body Measurement Tracker
                </Text>

                <View style={styles.measurementsGrid}>
                  {[
                    { label: "Weight", val: "174.5 lbs", change: "-1.5 lbs", isUp: false },
                    { label: "Skeletal Muscle Mass", val: "83.2 lbs", change: "+0.8 lbs", isUp: true },
                    { label: "Percent Body Fat", val: "18.4%", change: "-0.6%", isUp: false },
                    { label: "Visceral Fat", val: "Level 7", change: "-1", isUp: false },
                  ].map((m, idx) => (
                    <View key={idx} style={styles.measurementCard}>
                      <Text style={styles.measurementLabel}>{m.label}</Text>
                      <View style={styles.measurementValRow}>
                        <Text style={styles.measurementValue}>{m.val}</Text>
                        <View style={styles.changeBadge}>
                          <FlexoraIcon
                            name={m.isUp ? "arrow-up" : "arrow-down"}
                            size={10}
                          />
                          <Text style={styles.changeText}>{m.change}</Text>
                        </View>
                      </View>
                    </View>
                  ))}
                </View>
              </View>

              {/* CARD 3 — Weekly Check-in Form */}
              <View style={styles.cardContainer}>
                <Text style={styles.cardSectionLabel}>WEEKLY CHECK-IN FORM</Text>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Body Weight (lbs)</Text>
                  <TextInput
                    value={checkInWeight}
                    onChangeText={setCheckInWeight}
                    keyboardType="numeric"
                    style={styles.textInput}
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Sleep Quality</Text>
                  <View style={styles.pickerSim}>
                    <Text style={styles.pickerText}>{sleepQuality}</Text>
                  </View>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Stress Level</Text>
                  <View style={styles.pickerSim}>
                    <Text style={styles.pickerText}>{stressLevel}</Text>
                  </View>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Digestion Ratings</Text>
                  <View style={styles.pickerSim}>
                    <Text style={styles.pickerText}>{digestionRating}</Text>
                  </View>
                </View>

                <TouchableOpacity
                  onPress={() => setCheckInSubmitted(true)}
                  style={styles.primaryPillBtnFull}
                  activeOpacity={0.8}
                >
                  <Text style={styles.primaryPillBtnText}>
                    {checkInSubmitted ? "✓ Check-In Submitted" : "Submit Weekly Check-In"}
                  </Text>
                </TouchableOpacity>
              </View>

              {/* CARD 4 — Coach Messaging Chat Widget (Mohammed Sufiyan Zabi) */}
              <View style={styles.cardContainer}>
                <Text style={styles.cardSectionLabel}>COACH DIRECT MESSAGING</Text>

                {/* Coach Header */}
                <View style={styles.chatHeader}>
                  <View style={styles.coachAvatar}>
                    <Text style={styles.coachAvatarText}>MZ</Text>
                  </View>
                  <View style={styles.coachInfo}>
                    <Text style={styles.coachName}>Mohammed Sufiyan Zabi</Text>
                    <Text style={styles.coachStatus}>Online • Founder & Head Coach</Text>
                  </View>
                  <Text style={styles.chatTimestamp}>6:35 PM</Text>
                </View>

                {/* Messages Container */}
                <View style={styles.chatMessagesArea}>
                  {chatMessages.map((msg) => (
                    <View
                      key={msg.id}
                      style={[
                        styles.chatBubble,
                        msg.sender === userName
                          ? styles.userChatBubble
                          : styles.coachChatBubble,
                      ]}
                    >
                      {msg.isVoice ? (
                        <View style={styles.voiceMessageRow}>
                          <View style={styles.playIconCircle}>
                            <FlexoraIcon name="play" size={12} color="#000000" />
                          </View>
                          <View style={styles.waveformPlaceholder}>
                            <View style={[styles.waveBar, { height: 12 }]} />
                            <View style={[styles.waveBar, { height: 20 }]} />
                            <View style={[styles.waveBar, { height: 8 }]} />
                            <View style={[styles.waveBar, { height: 16 }]} />
                            <View style={[styles.waveBar, { height: 22 }]} />
                            <View style={[styles.waveBar, { height: 10 }]} />
                          </View>
                          <Text style={styles.voiceDuration}>{msg.duration}</Text>
                        </View>
                      ) : (
                        <Text
                          style={[
                            styles.chatText,
                            msg.sender === userName && { color: "#000000", fontWeight: "500" },
                          ]}
                        >
                          {msg.text}
                        </Text>
                      )}
                      <Text
                        style={[
                          styles.msgTime,
                          msg.sender === userName && { color: "rgba(0, 0, 0, 0.6)" },
                        ]}
                      >
                        {msg.time}
                      </Text>
                    </View>
                  ))}
                </View>

                {/* Message Input Row */}
                <View style={styles.chatInputRow}>
                  <TextInput
                    placeholder="Message Coach Mohammed..."
                    placeholderTextColor="#7E7767"
                    value={messageInput}
                    onChangeText={setMessageInput}
                    onSubmitEditing={handleSendMessage}
                    style={styles.chatTextInput}
                  />
                  <TouchableOpacity
                    onPress={handleSendMessage}
                    style={styles.sendButtonCircle}
                  >
                    <FlexoraIcon name="send" size={14} color="#000000" />
                  </TouchableOpacity>
                </View>
              </View>
            </>
          )}

          {/* ========================================================= */}
          {/* TAB 4: NOTIFICATIONS HUB (WITH PAYMENT DATE & DUE DATE)   */}
          {/* ========================================================= */}
          {activeTab === "notifications" && (
            <>
              {/* SECTION: PAYMENT & BILLING SUMMARY CARD */}
              <View style={styles.paymentCard}>
                <View style={styles.paymentCardHeader}>
                  <View style={styles.paymentIconBadge}>
                    <FlexoraIcon name="credit-card" size={20} color="#D4AF37" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.paymentCardTitle}>MEMBERSHIP & BILLING</Text>
                    <Text style={styles.paymentCardPlan}>Flexora Black VIP Elite Plan</Text>
                  </View>
                  <View style={styles.activeStatusBadge}>
                    <Text style={styles.activeStatusText}>ACTIVE</Text>
                  </View>
                </View>

                {/* Payment Date & Due Date Highlight Grid */}
                <View style={styles.paymentDatesGrid}>
                  {/* Last Payment Date */}
                  <View style={styles.paymentDateBox}>
                    <Text style={styles.paymentDateLabel}>LAST PAYMENT DATE</Text>
                    <Text style={styles.paymentDateValue}>August 15, 2026</Text>
                    <View style={styles.paymentStatusRow}>
                      <Text style={styles.paymentCheckIcon}>✓</Text>
                      <Text style={styles.paymentStatusPaid}>Paid • $199.00</Text>
                    </View>
                  </View>

                  {/* Payment Due Date */}
                  <View style={[styles.paymentDateBox, styles.paymentDueBox]}>
                    <Text style={styles.paymentDueLabel}>NEXT PAYMENT DUE DATE</Text>
                    <Text style={styles.paymentDueValue}>September 15, 2026</Text>
                    <View style={styles.paymentDueBadge}>
                      <Text style={styles.paymentDueDays}>Due in 28 days • Auto-renewal</Text>
                    </View>
                  </View>
                </View>

                {/* Payment Actions Row */}
                <View style={styles.paymentActionsRow}>
                  <TouchableOpacity style={styles.receiptButton}>
                    <FlexoraIcon name="receipt" size={14} color="#D4AF37" />
                    <Text style={styles.receiptButtonText}>Receipt #FLX-99482</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.managePaymentButton}>
                    <Text style={styles.managePaymentText}>Manage Billing</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* NOTIFICATIONS INBOX */}
              <View style={styles.cardContainer}>
                <Text style={styles.cardSectionLabel}>NOTIFICATIONS & ALERTS</Text>
                <Text style={styles.cardTitle}>Inbox ({userName})</Text>

                {[
                  {
                    type: "payment-due",
                    icon: "bell",
                    title: "Payment Due Date Reminder",
                    desc: "Your upcoming billing cycle for Flexora Black VIP ($199.00) is scheduled for September 15, 2026.",
                    time: "Just now",
                    isGold: true,
                  },
                  {
                    type: "payment-success",
                    icon: "check",
                    title: "Payment Confirmed",
                    desc: "Payment of $199.00 was successfully processed on August 15, 2026. Receipt #FLX-99482 is available.",
                    time: "2d ago",
                    isGold: true,
                  },
                  {
                    type: "coach",
                    icon: "user",
                    title: "Coach Mohammed Sufiyan Zabi",
                    desc: "Form check review complete: Great control on your incline press! Keep elbows tucked at 45 degrees.",
                    time: "4h ago",
                    isGold: false,
                  },
                  {
                    type: "workout",
                    icon: "dumbbell",
                    title: "Workout Reminder",
                    desc: "Push Day A scheduled for today. Warm-up starts with rotary cuff mobility.",
                    time: "6h ago",
                    isGold: false,
                  },
                  {
                    type: "checkin",
                    icon: "progress",
                    title: "Weekly Check-In Due",
                    desc: "Remember to submit weight and progress logs before Friday 6:00 PM EST.",
                    time: "1d ago",
                    isGold: false,
                  },
                ].map((n, i) => (
                  <View
                    key={i}
                    style={[
                      styles.notificationItem,
                      n.isGold && styles.notificationItemGold,
                    ]}
                  >
                    <View
                      style={[
                        styles.notifIconCircle,
                        n.isGold && styles.notifIconCircleGold,
                      ]}
                    >
                      <FlexoraIcon
                        name={n.icon}
                        size={16}
                        color={n.isGold ? "#000000" : "#D4AF37"}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.notifTitle, n.isGold && { color: "#FFD700" }]}>
                        {n.title}
                      </Text>
                      <Text style={styles.notifDesc}>{n.desc}</Text>
                    </View>
                    <Text style={styles.notifTime}>{n.time}</Text>
                  </View>
                ))}
              </View>
            </>
          )}

          {/* ========================================================= */}
          {/* TAB 5: SETTINGS HUB                                       */}
          {/* ========================================================= */}
          {activeTab === "settings" && (
            <View style={styles.cardContainer}>
              <Text style={styles.cardSectionLabel}>ACCOUNT & MEMBERSHIP</Text>
              <Text style={styles.cardTitle}>Client Profile</Text>

              <View style={styles.profileBox}>
                <View style={styles.userAvatarLarge}>
                  <Text style={styles.avatarTextLarge}>{userName.charAt(0)}</Text>
                </View>
                <Text style={styles.profileName}>{userName}</Text>
                <Text style={styles.profileEmail}>{userEmail}</Text>

                <View style={styles.profileTierBadge}>
                  <Text style={styles.profileTierText}>FLEXORA BLACK VIP</Text>
                </View>
              </View>

              {/* Membership details */}
              <View style={styles.profileDetailsBox}>
                <View style={styles.profileDetailRow}>
                  <Text style={styles.profileDetailLabel}>Assigned Head Coach</Text>
                  <Text style={styles.profileDetailVal}>Mohammed Sufiyan Zabi</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.profileDetailRow}>
                  <Text style={styles.profileDetailLabel}>Payment Date</Text>
                  <Text style={styles.profileDetailVal}>August 15, 2026</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.profileDetailRow}>
                  <Text style={styles.profileDetailLabel}>Next Due Date</Text>
                  <Text style={[styles.profileDetailVal, { color: "#D4AF37", fontWeight: "700" }]}>
                    September 15, 2026
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                onPress={() => router.replace("/login")}
                style={styles.logoutButtonFull}
              >
                <Text style={styles.logoutButtonFullText}>Log Out of Account</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>

      {/* ========================================================= */}
      {/* FIXED BOTTOM NAVIGATION BAR (5 ICONS - BLACK & GOLD)       */}
      {/* ========================================================= */}
      <View style={styles.bottomNavBar}>
        {[
          { id: "dashboard", label: "DASHBOARD", icon: "dashboard" },
          { id: "calendar", label: "CALENDAR", icon: "calendar" },
          { id: "progress", label: "PROGRESS", icon: "progress" },
          { id: "notifications", label: "NOTIFS", icon: "bell" },
          { id: "settings", label: "SETTINGS", icon: "gear" },
        ].map((nav) => {
          const isActive = activeTab === nav.id;
          return (
            <TouchableOpacity
              key={nav.id}
              onPress={() => setActiveTab(nav.id as TabType)}
              style={styles.navItem}
              activeOpacity={0.7}
            >
              <FlexoraIcon
                name={nav.icon}
                size={18}
                color={isActive ? "#D4AF37" : "#7E7767"}
              />
              <Text
                style={[
                  styles.navLabel,
                  isActive ? styles.navLabelActive : styles.navLabelInactive,
                ]}
              >
                {nav.label}
              </Text>
              {isActive && <View style={styles.activeDotUnderline} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screenBackground: {
    flex: 1,
    backgroundColor: "#000000",
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    paddingVertical: 24,
    paddingHorizontal: 16,
  },
  scrollContentWithNav: {
    flexGrow: 1,
    alignItems: "center",
    paddingTop: 16,
    paddingBottom: 95, // Space for fixed bottom navbar
    paddingHorizontal: 16,
  },
  mobileContainer: {
    width: "100%",
    maxWidth: 390,
    gap: 14,
  },

  // Top Header with Brand & Founder Subtitle
  topBrandHeader: {
    backgroundColor: "#0D0D0D",
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#2E2718",
    alignItems: "center",
    marginBottom: 4,
  },
  topBrandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  topLogoContainer: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#0D0D0D",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D4AF37",
    overflow: "hidden",
  },
  topLogoImage: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  brandTitleText: {
    fontSize: 15,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: 2,
  },
  brandAccentGold: {
    color: "#D4AF37",
  },
  founderHeaderBadge: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    gap: 4,
  },
  founderHeaderRole: {
    fontSize: 9,
    fontWeight: "800",
    color: "#D4AF37",
    letterSpacing: 0.8,
  },
  founderHeaderName: {
    fontSize: 10,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  // Admin styles
  adminHeader: {
    backgroundColor: "#0D0D0D",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#2E2718",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  brandBadgeSmall: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(212, 175, 55, 0.15)",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginBottom: 4,
    borderWidth: 1,
    borderColor: "#D4AF3744",
  },
  brandBadgeSmallText: {
    color: "#D4AF37",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1,
  },
  adminTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  adminTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  adminSubtitle: {
    fontSize: 12,
    color: "#C5BFB0",
  },
  founderMiniText: {
    fontSize: 10,
    color: "#7E7767",
    marginTop: 4,
  },
  highlightText: {
    color: "#D4AF37",
    fontWeight: "700",
  },
  logoutButtonSmall: {
    backgroundColor: "rgba(239, 68, 68, 0.15)",
    borderWidth: 1,
    borderColor: "#ef4444",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  logoutButtonText: {
    color: "#fca5a5",
    fontSize: 12,
    fontWeight: "700",
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#0D0D0D",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#2E2718",
    borderLeftWidth: 4,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: "#C5BFB0",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "900",
    marginTop: 4,
  },
  searchWrapper: {
    marginBottom: 14,
  },
  searchInput: {
    backgroundColor: "#161616",
    borderWidth: 1,
    borderColor: "#2E2718",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: "#FFFFFF",
    fontSize: 13,
  },
  userCardItem: {
    backgroundColor: "#161616",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#2E2718",
  },
  userCardAdmin: {
    borderColor: "#D4AF37",
    backgroundColor: "#14120A",
  },
  userCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  userCardLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  userAvatarSmall: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
  },
  userAvatarText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 14,
  },
  userCardName: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  userCardEmail: {
    color: "#C5BFB0",
    fontSize: 11,
  },
  roleBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  roleBadgeText: {
    fontSize: 10,
    fontWeight: "800",
  },
  userCardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#2E2718",
  },
  userMetaText: {
    fontSize: 11,
    color: "#7E7767",
  },
  userMetaVal: {
    color: "#FFFFFF",
  },
  removeUserBtn: {
    backgroundColor: "rgba(239, 68, 68, 0.15)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  removeUserText: {
    color: "#fca5a5",
    fontSize: 10,
    fontWeight: "700",
  },

  // Client Dashboard Top Bar
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greetingTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  memberTag: {
    fontSize: 12,
    color: "#D4AF37",
    fontWeight: "600",
    marginTop: 2,
  },
  topBarIcons: {
    flexDirection: "row",
    gap: 10,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#0D0D0D",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2E2718",
    position: "relative",
  },
  notificationDot: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#D4AF37",
  },
  streakRow: {
    alignItems: "flex-end",
  },
  streakChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#0D0D0D",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#332A15",
  },
  streakNumber: {
    color: "#D4AF37",
    fontWeight: "900",
    fontSize: 13,
  },
  streakLabel: {
    color: "#C5BFB0",
    fontSize: 11,
  },

  // Card styles
  cardContainer: {
    backgroundColor: "#0D0D0D",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#2E2718",
  },
  cardSectionLabel: {
    fontSize: 11,
    fontWeight: "800",
    color: "#D4AF37",
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 12,
  },
  workoutRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  workoutDetails: {
    flex: 1,
  },
  workoutTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  workoutMeta: {
    fontSize: 11,
    color: "#C5BFB0",
    marginBottom: 12,
  },
  primaryPillBtn: {
    backgroundColor: "#D4AF37",
    borderRadius: 28,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignSelf: "flex-start",
  },
  primaryPillBtnFull: {
    backgroundColor: "#D4AF37",
    borderRadius: 28,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 8,
  },
  primaryPillBtnText: {
    color: "#000000",
    fontWeight: "800",
    fontSize: 13,
    letterSpacing: 0.3,
  },
  workoutImagePlaceholder: {
    width: 100,
    height: 80,
    backgroundColor: "#161616",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2E2718",
    gap: 4,
  },
  placeholderLabel: {
    color: "#C5BFB0",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  paginationRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    marginTop: 12,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#1E1E1E",
  },
  dotActive: {
    backgroundColor: "#D4AF37",
    width: 16,
  },

  // Grid layout
  twoColumnGrid: {
    flexDirection: "row",
    gap: 12,
  },
  gridColumn: {
    flex: 1,
  },
  macroGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
    gap: 8,
  },
  waterTrackerRow: {
    marginTop: 12,
    alignItems: "center",
  },
  waterBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#161616",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#2E2718",
  },
  waterText: {
    color: "#C5BFB0",
    fontSize: 11,
    fontWeight: "600",
  },
  gifPlaceholderBox: {
    height: 120,
    backgroundColor: "#161616",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2E2718",
    gap: 4,
    marginBottom: 8,
  },
  cardFootnote: {
    fontSize: 11,
    color: "#C5BFB0",
    lineHeight: 14,
  },

  // Weekly activity
  weeklyDaysRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    height: 70,
    paddingTop: 10,
  },
  dayCol: {
    alignItems: "center",
    flex: 1,
    height: "100%",
    justifyContent: "flex-end",
  },
  barTrack: {
    width: 12,
    height: 45,
    backgroundColor: "#161616",
    borderRadius: 6,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  barFill: {
    width: "100%",
    borderRadius: 6,
  },
  dayInitialText: {
    color: "#7E7767",
    fontSize: 11,
    marginTop: 6,
  },

  // Announcement
  announcementContent: {
    backgroundColor: "#14120A",
    padding: 12,
    borderRadius: 12,
    borderLeftWidth: 3,
    borderLeftColor: "#D4AF37",
    borderWidth: 1,
    borderColor: "#332A15",
  },
  announcementHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  announcementAuthor: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  announcementBadge: {
    color: "#D4AF37",
    fontSize: 9,
    fontWeight: "800",
    textTransform: "uppercase",
  },
  announcementText: {
    color: "#C5BFB0",
    fontSize: 12,
    lineHeight: 18,
    fontStyle: "italic",
  },

  // Page 3 Progress Header
  topHeaderTitleRow: {
    marginBottom: 4,
  },
  headerTitleText: {
    fontSize: 15,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },

  // Meals breakdown
  mealRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingVertical: 10,
  },
  mealMainInfo: {
    flex: 1,
    paddingRight: 10,
  },
  mealName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  mealPortion: {
    fontSize: 11,
    color: "#C5BFB0",
    marginTop: 2,
  },
  mealAlternative: {
    fontSize: 10,
    color: "#7E7767",
    fontStyle: "italic",
    marginTop: 2,
  },
  mealCalories: {
    fontSize: 12,
    fontWeight: "800",
    color: "#D4AF37",
  },
  divider: {
    height: 1,
    backgroundColor: "#2E2718",
  },

  // Graph visualization
  subSectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  chartPlaceholderBox: {
    height: 110,
    backgroundColor: "#161616",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2E2718",
    position: "relative",
    overflow: "hidden",
  },
  graphLinesContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  graphLine: {
    position: "absolute",
    left: 10,
    right: 10,
  },
  graphPoint: {
    position: "absolute",
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#D4AF37",
  },
  monthLabelsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    marginTop: 6,
  },
  monthLabelText: {
    fontSize: 10,
    color: "#7E7767",
  },

  // Measurements Grid
  measurementsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  measurementCard: {
    width: "48%",
    backgroundColor: "#161616",
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2E2718",
  },
  measurementLabel: {
    fontSize: 11,
    color: "#C5BFB0",
  },
  measurementValRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  measurementValue: {
    fontSize: 16,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  changeBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  changeText: {
    fontSize: 10,
    color: "#D4AF37",
    fontWeight: "700",
  },

  // Check-in input
  inputGroup: {
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#E0D5B7",
    marginBottom: 4,
  },
  textInput: {
    backgroundColor: "#161616",
    borderWidth: 1,
    borderColor: "#2E2718",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: "#FFFFFF",
    fontSize: 13,
  },
  pickerSim: {
    backgroundColor: "#161616",
    borderWidth: 1,
    borderColor: "#2E2718",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  pickerText: {
    color: "#FFFFFF",
    fontSize: 13,
  },

  // Chat Widget
  chatHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#2E2718",
  },
  coachAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#D4AF37",
    justifyContent: "center",
    alignItems: "center",
  },
  coachAvatarText: {
    color: "#000000",
    fontWeight: "900",
    fontSize: 14,
  },
  coachInfo: {
    flex: 1,
  },
  coachName: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 13,
  },
  coachStatus: {
    color: "#D4AF37",
    fontSize: 10,
    fontWeight: "600",
  },
  chatTimestamp: {
    color: "#7E7767",
    fontSize: 10,
  },
  chatMessagesArea: {
    gap: 10,
    marginBottom: 12,
  },
  chatBubble: {
    maxWidth: "85%",
    borderRadius: 14,
    padding: 10,
  },
  coachChatBubble: {
    backgroundColor: "#161616",
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "#2E2718",
  },
  userChatBubble: {
    backgroundColor: "#D4AF37",
    alignSelf: "flex-end",
  },
  chatText: {
    color: "#FFFFFF",
    fontSize: 12,
    lineHeight: 16,
  },
  msgTime: {
    color: "rgba(255, 255, 255, 0.6)",
    fontSize: 9,
    alignSelf: "flex-end",
    marginTop: 4,
  },
  voiceMessageRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  playIconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#D4AF37",
    justifyContent: "center",
    alignItems: "center",
  },
  waveformPlaceholder: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    width: 80,
  },
  waveBar: {
    width: 3,
    backgroundColor: "#D4AF37",
    borderRadius: 2,
  },
  voiceDuration: {
    color: "#C5BFB0",
    fontSize: 10,
  },
  chatInputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  chatTextInput: {
    flex: 1,
    backgroundColor: "#161616",
    borderWidth: 1,
    borderColor: "#2E2718",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    color: "#FFFFFF",
    fontSize: 12,
  },
  sendButtonCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#D4AF37",
    justifyContent: "center",
    alignItems: "center",
  },

  // Calendar Sim
  calendarSimBox: {
    backgroundColor: "#161616",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2E2718",
  },
  calendarMonthTitle: {
    color: "#D4AF37",
    fontWeight: "800",
    fontSize: 12,
    textAlign: "center",
    marginBottom: 10,
    letterSpacing: 1,
  },
  calendarGridSim: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    justifyContent: "center",
  },
  calDayBox: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: "#0D0D0D",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2E2718",
  },
  calDayCompleted: {
    backgroundColor: "#D4AF37",
    borderColor: "#D4AF37",
  },
  calDayToday: {
    borderWidth: 2,
    borderColor: "#FFD700",
  },
  calDayText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
  },

  // PAYMENT & BILLING CARD (NOTIFIES TAB)
  paymentCard: {
    backgroundColor: "#0D0D0D",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#D4AF3755",
    shadowColor: "#D4AF37",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },
  paymentCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 14,
  },
  paymentIconBadge: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#14120A",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#332A15",
  },
  paymentCardTitle: {
    fontSize: 11,
    fontWeight: "800",
    color: "#D4AF37",
    letterSpacing: 1,
  },
  paymentCardPlan: {
    fontSize: 14,
    fontWeight: "800",
    color: "#FFFFFF",
    marginTop: 2,
  },
  activeStatusBadge: {
    backgroundColor: "rgba(212, 175, 55, 0.15)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#D4AF37",
  },
  activeStatusText: {
    color: "#D4AF37",
    fontSize: 10,
    fontWeight: "800",
  },
  paymentDatesGrid: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
  },
  paymentDateBox: {
    flex: 1,
    backgroundColor: "#161616",
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2E2718",
  },
  paymentDueBox: {
    backgroundColor: "#14120A",
    borderColor: "#D4AF3766",
  },
  paymentDateLabel: {
    fontSize: 9,
    fontWeight: "800",
    color: "#7E7767",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  paymentDueLabel: {
    fontSize: 9,
    fontWeight: "800",
    color: "#D4AF37",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  paymentDateValue: {
    fontSize: 13,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  paymentDueValue: {
    fontSize: 13,
    fontWeight: "900",
    color: "#FFD700",
  },
  paymentStatusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 4,
  },
  paymentCheckIcon: {
    color: "#D4AF37",
    fontSize: 10,
    fontWeight: "bold",
  },
  paymentStatusPaid: {
    color: "#C5BFB0",
    fontSize: 10,
    fontWeight: "600",
  },
  paymentDueBadge: {
    marginTop: 4,
  },
  paymentDueDays: {
    color: "#D4AF37",
    fontSize: 10,
    fontWeight: "700",
  },
  paymentActionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#2E2718",
  },
  receiptButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#161616",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#2E2718",
  },
  receiptButtonText: {
    color: "#C5BFB0",
    fontSize: 11,
    fontWeight: "600",
  },
  managePaymentButton: {
    backgroundColor: "#D4AF37",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  managePaymentText: {
    color: "#000000",
    fontSize: 11,
    fontWeight: "800",
  },

  // Notifications Items
  notificationItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#2E2718",
  },
  notificationItemGold: {
    backgroundColor: "rgba(212, 175, 55, 0.05)",
    marginHorizontal: -8,
    paddingHorizontal: 8,
    borderRadius: 10,
  },
  notifIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#161616",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2E2718",
  },
  notifIconCircleGold: {
    backgroundColor: "#D4AF37",
    borderColor: "#FFD700",
  },
  notifTitle: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 13,
  },
  notifDesc: {
    color: "#C5BFB0",
    fontSize: 11,
    marginTop: 2,
    lineHeight: 15,
  },
  notifTime: {
    color: "#7E7767",
    fontSize: 10,
  },

  // Profile / Settings
  profileBox: {
    alignItems: "center",
    marginVertical: 16,
  },
  userAvatarLarge: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "#D4AF37",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
    shadowColor: "#D4AF37",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  avatarTextLarge: {
    color: "#000000",
    fontSize: 28,
    fontWeight: "900",
  },
  profileName: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
  },
  profileEmail: {
    color: "#C5BFB0",
    fontSize: 12,
    marginTop: 2,
  },
  profileTierBadge: {
    backgroundColor: "#14120A",
    borderWidth: 1,
    borderColor: "#D4AF37",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginTop: 8,
  },
  profileTierText: {
    color: "#D4AF37",
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1,
  },
  profileDetailsBox: {
    backgroundColor: "#161616",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#2E2718",
    marginVertical: 12,
    gap: 8,
  },
  profileDetailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  profileDetailLabel: {
    color: "#7E7767",
    fontSize: 12,
  },
  profileDetailVal: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  logoutButtonFull: {
    backgroundColor: "rgba(239, 68, 68, 0.15)",
    borderWidth: 1,
    borderColor: "#ef4444",
    paddingVertical: 12,
    borderRadius: 24,
    alignItems: "center",
    marginTop: 10,
  },
  logoutButtonFullText: {
    color: "#fca5a5",
    fontWeight: "700",
    fontSize: 13,
  },

  // Fixed Bottom Navigation Bar (Black & Gold)
  bottomNavBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 65,
    backgroundColor: "#0A0A0A",
    borderTopWidth: 1,
    borderTopColor: "#2E2718",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: 10,
    zIndex: 100,
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 4,
    position: "relative",
  },
  navLabel: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.3,
    marginTop: 2,
  },
  navLabelActive: {
    color: "#D4AF37",
  },
  navLabelInactive: {
    color: "#7E7767",
  },
  activeDotUnderline: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#D4AF37",
    marginTop: 2,
  },
});