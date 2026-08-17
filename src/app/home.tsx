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
  View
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

  // Interactive state for chat
  const [chatMessages, setChatMessages] = useState([
    {
      id: "1",
      sender: "Coach Sarah",
      text: "Hey Alex! Great job hitting your protein target yesterday. Make sure to stay hydrated today!",
      time: "6:35 PM",
      isVoice: false,
    },
    {
      id: "2",
      sender: "Coach Sarah",
      text: "Voice message",
      time: "6:36 PM",
      isVoice: true,
      duration: "0:42",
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
  // ADMIN PORTAL VIEW (Preserving Admin Logic & Styled with Flexora Theme)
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
                <View style={styles.adminTitleRow}>
                  <FlexoraIcon name="shield" size={20} color="#F5811E" />
                  <Text style={styles.adminTitle}>Admin Portal</Text>
                </View>
                <Text style={styles.adminSubtitle}>
                  Logged in as <Text style={styles.highlightText}>{userName}</Text> ({userEmail})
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
              <View style={[styles.statCard, { borderLeftColor: "#F5811E" }]}>
                <Text style={styles.statLabel}>TOTAL USERS</Text>
                <Text style={[styles.statValue, { color: "#F5811E" }]}>
                  {usersList.length}
                </Text>
              </View>

              <View style={[styles.statCard, { borderLeftColor: "#2FB6C4" }]}>
                <Text style={styles.statLabel}>CLIENT USERS</Text>
                <Text style={[styles.statValue, { color: "#2FB6C4" }]}>
                  {normalUsersCount}
                </Text>
              </View>

              <View style={[styles.statCard, { borderLeftColor: "#3DDC97" }]}>
                <Text style={styles.statLabel}>ADMINS</Text>
                <Text style={[styles.statValue, { color: "#3DDC97" }]}>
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
                  placeholderTextColor="#6E8A8C"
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
                          { backgroundColor: item.role === "admin" ? "#F5811E" : "#153F42" },
                        ]}
                      >
                        <Text style={styles.userAvatarText}>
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
                            item.role === "admin" ? "rgba(245, 129, 30, 0.2)" : "rgba(47, 182, 196, 0.2)",
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.roleBadgeText,
                          { color: item.role === "admin" ? "#F5811E" : "#2FB6C4" },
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
                          Spent: <Text style={{ color: "#3DDC97", fontWeight: "600" }}>{item.totalSpent}</Text>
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
  // CLIENT PORTAL (PAGE 2: Daily Dashboard & PAGE 3: Nutrition & Progress)
  // -------------------------------------------------------------
  return (
    <View style={styles.screenBackground}>
      <ScrollView
        contentContainerStyle={styles.scrollContentWithNav}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.mobileContainer}>
          {/* ========================================================= */}
          {/* TAB 1: DAILY DASHBOARD & WORKOUT HUB (PAGE 2)             */}
          {/* ========================================================= */}
          {activeTab === "dashboard" && (
            <>
              {/* Top Greeting Bar */}
              <View style={styles.topBar}>
                <View>
                  <Text style={styles.greetingTitle}>Welcome back, {userName.split(" ")[0]}.</Text>
                  <Text style={styles.memberTag}>Flexora Pro Member.</Text>
                </View>

                <View style={styles.topBarIcons}>
                  <TouchableOpacity style={styles.iconButton}>
                    <FlexoraIcon name="bell" size={18} color="#9FB8BA" />
                    <View style={styles.notificationDot} />
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.iconButton}>
                    <FlexoraIcon name="gear" size={18} color="#9FB8BA" />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Daily Streak Chip Row */}
              <View style={styles.streakRow}>
                <View style={styles.streakChip}>
                  <FlexoraIcon name="flame" size={16} color="#F5811E" />
                  <Text style={styles.streakNumber}>34</Text>
                  <Text style={styles.streakLabel}>Daily Streak</Text>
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

                  {/* Gray Placeholder Box for Workout Photo */}
                  <View style={styles.workoutImagePlaceholder}>
                    <FlexoraIcon name="dumbbell" size={24} color="#9FB8BA" />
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
                      color="#F5811E"
                      percentage={77}
                    />
                    <ProgressRing
                      label="Protein"
                      value="140g"
                      target="180g"
                      color="#2FB6C4"
                      percentage={78}
                    />
                    <ProgressRing
                      label="Carbs"
                      value="210g"
                      target="250g"
                      color="#3A7BD5"
                      percentage={84}
                    />
                    <ProgressRing
                      label="Fats"
                      value="55g"
                      target="70g"
                      color="#E85D9C"
                      percentage={78}
                    />
                  </View>

                  {/* Water Tracker */}
                  <View style={styles.waterTrackerRow}>
                    <TouchableOpacity
                      onPress={() => setWaterGlasses((prev) => (prev < 8 ? prev + 1 : 1))}
                      style={styles.waterBtn}
                    >
                      <FlexoraIcon name="water-drop" size={16} />
                      <Text style={styles.waterText}>{waterGlasses}/8 glasses</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Right Card — Exercise Form References */}
                <View style={[styles.cardContainer, styles.gridColumn]}>
                  <Text style={styles.cardSectionLabel}>EXERCISE FORM REFERENCES</Text>

                  {/* Gray Placeholder Box for Video/GIF */}
                  <View style={styles.gifPlaceholderBox}>
                    <FlexoraIcon name="play" size={24} color="#9FB8BA" />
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
                              backgroundColor: item.active ? "#F5811E" : "#153F42",
                            },
                          ]}
                        />
                      </View>
                      <Text
                        style={[
                          styles.dayInitialText,
                          item.active && { color: "#FFFFFF", fontWeight: "700" },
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
                <Text style={styles.cardSectionLabel}>COACH ANNOUNCEMENTS</Text>
                <View style={styles.announcementContent}>
                  <Text style={styles.announcementText}>
                    Coach announcement: Please make sure to submit your weekly check-in form and body measurements before Friday at 6:00 PM EST. Keep pushing!
                  </Text>
                </View>
              </View>
            </>
          )}

          {/* ========================================================= */}
          {/* TAB 3: NUTRITION & PROGRESS HUB (PAGE 3)                  */}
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

              {/* CARD 2 — Progress Analytics & Coach Messaging */}
              <View style={styles.cardContainer}>
                <Text style={styles.cardSectionLabel}>PROGRESS ANALYTICS</Text>

                {/* Sub-section: Weight Graph */}
                <Text style={styles.subSectionTitle}>Weight Graph</Text>

                {/* Gray Placeholder Box / Graph visualization */}
                <View style={styles.chartPlaceholderBox}>
                  {/* Simple SVG/View Line Simulation */}
                  <View style={styles.graphLinesContainer}>
                    <View style={[styles.graphLine, { bottom: "40%", height: 2, backgroundColor: "#3DDC97" }]} />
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



              {/* CARD 5 — Coach Messaging Chat Widget */}
              <View style={styles.cardContainer}>
                <Text style={styles.cardSectionLabel}>COACH MESSAGING</Text>

                {/* Coach Header */}
                <View style={styles.chatHeader}>
                  <View style={styles.coachAvatar}>
                    <Text style={styles.coachAvatarText}>CS</Text>
                  </View>
                  <View style={styles.coachInfo}>
                    <Text style={styles.coachName}>Coach Sarah</Text>
                    <Text style={styles.coachStatus}>Online • Flexora Head Coach</Text>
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
                            <FlexoraIcon name="play" size={12} color="#FFFFFF" />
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
                        <Text style={styles.chatText}>{msg.text}</Text>
                      )}
                      <Text style={styles.msgTime}>{msg.time}</Text>
                    </View>
                  ))}
                </View>

                {/* Message Input Row */}
                <View style={styles.chatInputRow}>
                  <TextInput
                    placeholder="Type a message..."
                    placeholderTextColor="#6E8A8C"
                    value={messageInput}
                    onChangeText={setMessageInput}
                    onSubmitEditing={handleSendMessage}
                    style={styles.chatTextInput}
                  />
                  <TouchableOpacity
                    onPress={handleSendMessage}
                    style={styles.sendButtonCircle}
                  >
                    <FlexoraIcon name="send" size={14} color="#FFFFFF" />
                  </TouchableOpacity>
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
                        (day === 3 || day === 5 || day === 7 || day === 10) && styles.calDayCompleted,
                        day === 10 && styles.calDayToday,
                      ]}
                    >
                      <Text style={styles.calDayText}>{day}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          )}

          {/* ========================================================= */}
          {/* TAB 4: NOTIFICATIONS HUB                                  */}
          {/* ========================================================= */}
          {activeTab === "notifications" && (
            <View style={styles.cardContainer}>
              <Text style={styles.cardSectionLabel}>NOTIFICATIONS & ANNOUNCEMENTS</Text>
              <Text style={styles.cardTitle}>Inbox</Text>

              {[
                { title: "Workout Reminder", desc: "Push Day A scheduled for today at 5:00 PM.", time: "2h ago" },
                { title: "Weekly Check-In Due", desc: "Don't forget to upload your progress photos by Friday.", time: "1d ago" },
                { title: "Coach Feedback", desc: "Coach Sarah reviewed your form video.", time: "2d ago" },
              ].map((n, i) => (
                <View key={i} style={styles.notificationItem}>
                  <FlexoraIcon name="bell" size={16} color="#F5811E" />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.notifTitle}>{n.title}</Text>
                    <Text style={styles.notifDesc}>{n.desc}</Text>
                  </View>
                  <Text style={styles.notifTime}>{n.time}</Text>
                </View>
              ))}
            </View>
          )}

          {/* ========================================================= */}
          {/* TAB 5: SETTINGS HUB                                       */}
          {/* ========================================================= */}
          {activeTab === "settings" && (
            <View style={styles.cardContainer}>
              <Text style={styles.cardSectionLabel}>ACCOUNT SETTINGS</Text>
              <Text style={styles.cardTitle}>Client Profile</Text>

              <View style={styles.profileBox}>
                <View style={styles.userAvatarLarge}>
                  <Text style={styles.avatarTextLarge}>{userName.charAt(0)}</Text>
                </View>
                <Text style={styles.profileName}>{userName}</Text>
                <Text style={styles.profileEmail}>{userEmail}</Text>
              </View>

              <TouchableOpacity
                onPress={() => router.replace("/login")}
                style={styles.logoutButtonFull}
              >
                <Text style={styles.logoutButtonText}>Log Out of Account</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>

      {/* ========================================================= */}
      {/* FIXED BOTTOM NAVIGATION BAR (5 ICONS)                      */}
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
                color={isActive ? "#F5811E" : "#9FB8BA"}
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
    backgroundColor: "#0B2A2E",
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
    paddingTop: 20,
    paddingBottom: 90, // Space for fixed bottom navbar
    paddingHorizontal: 16,
  },
  mobileContainer: {
    width: "100%",
    maxWidth: 390,
    gap: 14,
  },

  // Admin styles
  adminHeader: {
    backgroundColor: "#0F3538",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#1E4C50",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  adminTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  adminTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  adminSubtitle: {
    fontSize: 12,
    color: "#9FB8BA",
  },
  highlightText: {
    color: "#F5811E",
    fontWeight: "700",
  },
  logoutButtonSmall: {
    backgroundColor: "rgba(239, 68, 68, 0.2)",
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
    backgroundColor: "#0F3538",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#1E4C50",
    borderLeftWidth: 4,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: "#9FB8BA",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "800",
    marginTop: 4,
  },
  searchWrapper: {
    marginBottom: 14,
  },
  searchInput: {
    backgroundColor: "#153F42",
    borderWidth: 1,
    borderColor: "#1E4C50",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: "#FFFFFF",
    fontSize: 13,
  },
  userCardItem: {
    backgroundColor: "#153F42",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#1E4C50",
  },
  userCardAdmin: {
    borderColor: "#F5811E",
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
    fontWeight: "700",
    fontSize: 14,
  },
  userCardName: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  userCardEmail: {
    color: "#9FB8BA",
    fontSize: 11,
  },
  roleBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  roleBadgeText: {
    fontSize: 10,
    fontWeight: "700",
  },
  userCardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#1E4C50",
  },
  userMetaText: {
    fontSize: 11,
    color: "#9FB8BA",
  },
  userMetaVal: {
    color: "#FFFFFF",
  },
  removeUserBtn: {
    backgroundColor: "rgba(239, 68, 68, 0.2)",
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
    fontWeight: "700",
    color: "#FFFFFF",
  },
  memberTag: {
    fontSize: 12,
    color: "#9FB8BA",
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
    backgroundColor: "#0F3538",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1E4C50",
    position: "relative",
  },
  notificationDot: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#F5811E",
  },
  streakRow: {
    alignItems: "flex-end",
  },
  streakChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#0F3538",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#1E4C50",
  },
  streakNumber: {
    color: "#F5811E",
    fontWeight: "800",
    fontSize: 13,
  },
  streakLabel: {
    color: "#9FB8BA",
    fontSize: 11,
  },

  // Card styles
  cardContainer: {
    backgroundColor: "#0F3538",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#1E4C50",
  },
  cardSectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "#9FB8BA",
    letterSpacing: 0.5,
    textTransform: "uppercase",
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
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
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  workoutMeta: {
    fontSize: 11,
    color: "#9FB8BA",
    marginBottom: 12,
  },
  primaryPillBtn: {
    backgroundColor: "#F5811E",
    borderRadius: 28,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignSelf: "flex-start",
  },
  primaryPillBtnFull: {
    backgroundColor: "#F5811E",
    borderRadius: 28,
    paddingVertical: 12,
    alignItems: "center",
    marginTop: 8,
  },
  primaryPillBtnText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 13,
  },
  workoutImagePlaceholder: {
    width: 100,
    height: 80,
    backgroundColor: "#3a3a3a",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1E4C50",
    gap: 4,
  },
  placeholderLabel: {
    color: "#9FB8BA",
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
    backgroundColor: "#153F42",
  },
  dotActive: {
    backgroundColor: "#F5811E",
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
    backgroundColor: "#153F42",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  waterText: {
    color: "#9FB8BA",
    fontSize: 11,
    fontWeight: "600",
  },
  gifPlaceholderBox: {
    height: 120,
    backgroundColor: "#3a3a3a",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1E4C50",
    gap: 4,
    marginBottom: 8,
  },
  cardFootnote: {
    fontSize: 11,
    color: "#9FB8BA",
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
    backgroundColor: "#153F42",
    borderRadius: 6,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  barFill: {
    width: "100%",
    borderRadius: 6,
  },
  dayInitialText: {
    color: "#9FB8BA",
    fontSize: 11,
    marginTop: 6,
  },

  // Announcement
  announcementContent: {
    backgroundColor: "#153F42",
    padding: 12,
    borderRadius: 12,
    borderLeftWidth: 3,
    borderLeftColor: "#F5811E",
  },
  announcementText: {
    color: "#9FB8BA",
    fontSize: 12,
    lineHeight: 18,
  },

  // Page 3 Progress Header
  topHeaderTitleRow: {
    marginBottom: 4,
  },
  headerTitleText: {
    fontSize: 15,
    fontWeight: "800",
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
    color: "#9FB8BA",
    marginTop: 2,
  },
  mealAlternative: {
    fontSize: 10,
    color: "#6E8A8C",
    fontStyle: "italic",
    marginTop: 2,
  },
  mealCalories: {
    fontSize: 12,
    fontWeight: "700",
    color: "#F5811E",
  },
  divider: {
    height: 1,
    backgroundColor: "#1E4C50",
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
    backgroundColor: "#3a3a3a",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1E4C50",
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
    backgroundColor: "#F5811E",
  },
  monthLabelsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    marginTop: 6,
  },
  monthLabelText: {
    fontSize: 10,
    color: "#9FB8BA",
  },

  // Measurements Grid
  measurementsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  measurementCard: {
    width: "48%",
    backgroundColor: "#153F42",
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#1E4C50",
  },
  measurementLabel: {
    fontSize: 11,
    color: "#9FB8BA",
  },
  measurementValRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  measurementValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  changeBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  changeText: {
    fontSize: 10,
    color: "#9FB8BA",
  },

  // Check-in input
  inputGroup: {
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#9FB8BA",
    marginBottom: 4,
  },
  textInput: {
    backgroundColor: "#153F42",
    borderWidth: 1,
    borderColor: "#1E4C50",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: "#FFFFFF",
    fontSize: 13,
  },
  pickerSim: {
    backgroundColor: "#153F42",
    borderWidth: 1,
    borderColor: "#1E4C50",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  pickerText: {
    color: "#FFFFFF",
    fontSize: 13,
  },

  // Progress photos
  photoUploadRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
  },
  photoUploadCol: {
    flex: 1,
    alignItems: "center",
  },
  photoUploadBox: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: "#3a3a3a",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#1E4C50",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
  },
  photoPlaceholderText: {
    color: "#9FB8BA",
    fontSize: 9,
    fontWeight: "700",
  },
  photoLabel: {
    fontSize: 11,
    color: "#9FB8BA",
    marginTop: 4,
  },

  // Chat Widget
  chatHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#1E4C50",
  },
  coachAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F5811E",
    justifyContent: "center",
    alignItems: "center",
  },
  coachAvatarText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 14,
  },
  coachInfo: {
    flex: 1,
  },
  coachName: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 13,
  },
  coachStatus: {
    color: "#3DDC97",
    fontSize: 10,
  },
  chatTimestamp: {
    color: "#9FB8BA",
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
    backgroundColor: "#153F42",
    alignSelf: "flex-start",
  },
  userChatBubble: {
    backgroundColor: "#F5811E",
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
    backgroundColor: "#F5811E",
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
    backgroundColor: "#FFFFFF",
    borderRadius: 2,
  },
  voiceDuration: {
    color: "#9FB8BA",
    fontSize: 10,
  },
  chatInputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  chatTextInput: {
    flex: 1,
    backgroundColor: "#153F42",
    borderWidth: 1,
    borderColor: "#1E4C50",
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
    backgroundColor: "#F5811E",
    justifyContent: "center",
    alignItems: "center",
  },

  // Calendar Sim
  calendarSimBox: {
    backgroundColor: "#153F42",
    padding: 12,
    borderRadius: 12,
  },
  calendarMonthTitle: {
    color: "#F5811E",
    fontWeight: "700",
    fontSize: 12,
    textAlign: "center",
    marginBottom: 10,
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
    backgroundColor: "#0F3538",
    justifyContent: "center",
    alignItems: "center",
  },
  calDayCompleted: {
    backgroundColor: "#F5811E",
  },
  calDayToday: {
    borderWidth: 2,
    borderColor: "#3DDC97",
  },
  calDayText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
  },

  // Notifications Item
  notificationItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#1E4C50",
  },
  notifTitle: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 13,
  },
  notifDesc: {
    color: "#9FB8BA",
    fontSize: 11,
    marginTop: 2,
  },
  notifTime: {
    color: "#6E8A8C",
    fontSize: 10,
  },

  // Profile / Settings
  profileBox: {
    alignItems: "center",
    marginVertical: 16,
  },
  userAvatarLarge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#F5811E",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  avatarTextLarge: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "800",
  },
  profileName: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
  profileEmail: {
    color: "#9FB8BA",
    fontSize: 12,
    marginTop: 2,
  },
  logoutButtonFull: {
    backgroundColor: "rgba(239, 68, 68, 0.2)",
    borderWidth: 1,
    borderColor: "#ef4444",
    paddingVertical: 12,
    borderRadius: 24,
    alignItems: "center",
    marginTop: 10,
  },

  // Fixed Bottom Navigation Bar
  bottomNavBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 65,
    backgroundColor: "#0B2A2E",
    borderTopWidth: 1,
    borderTopColor: "#1E4C50",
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
    fontWeight: "700",
    letterSpacing: 0.3,
    marginTop: 2,
  },
  navLabelActive: {
    color: "#F5811E",
  },
  navLabelInactive: {
    color: "#9FB8BA",
  },
  activeDotUnderline: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#F5811E",
    marginTop: 2,
  },
});