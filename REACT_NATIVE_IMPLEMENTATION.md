# React Native Implementation Guide

This document provides detailed specifications for implementing the SafeGuard AI mobile app for women and children cyber safety reporting.

## 📱 React Native Implementation

### Project Setup

```bash
# Create React Native project
npx react-native@latest init SafeGuardMobile --template react-native-template-typescript

# Navigate to project
cd SafeGuardMobile

# Install dependencies
npm install @react-navigation/native @react-navigation/stack
npm install react-native-screens react-native-safe-area-context
npm install react-native-vector-icons
npm install @react-native-async-storage/async-storage
npm install react-native-image-picker
npm install react-native-contacts
npm install react-native-location
```

### File Structure

```
src/
├── components/
│   ├── ReportForm.tsx
│   ├── EmergencyButton.tsx
│   ├── ReportsList.tsx
│   └── SafetyTips.tsx
├── screens/
│   ├── HomeScreen.tsx
│   ├── ReportScreen.tsx
│   ├── MyReportsScreen.tsx
│   └── EmergencyScreen.tsx
├── services/
│   ├── ApiService.ts
│   ├── LocationService.ts
│   └── NotificationService.ts
├── types/
│   └── index.ts
├── utils/
│   ├── storage.ts
│   └── permissions.ts
└── navigation/
    └── AppNavigator.tsx
```

### Core Components

#### 1. HomeScreen.tsx

```typescript
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const HomeScreen: React.FC = ({ navigation }) => {
  const handleEmergency = () => {
    Alert.alert(
      'Emergency Services',
      'Are you in immediate danger?',
      [
        { text: 'No', style: 'cancel' },
        { 
          text: 'Yes - Call 911', 
          onPress: () => Linking.openURL('tel:911'),
          style: 'destructive'
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Icon name="shield" size={40} color="#ec4899" />
        <Text style={styles.title}>SafeGuard</Text>
        <Text style={styles.subtitle}>Your Safety Companion</Text>
      </View>

      <View style={styles.quickActions}>
        <TouchableOpacity
          style={[styles.actionButton, styles.reportButton]}
          onPress={() => navigation.navigate('Report')}
        >
          <Icon name="report" size={24} color="white" />
          <Text style={styles.actionButtonText}>Report Incident</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.emergencyButton]}
          onPress={handleEmergency}
        >
          <Icon name="emergency" size={24} color="white" />
          <Text style={styles.actionButtonText}>Emergency Help</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.reportsButton]}
          onPress={() => navigation.navigate('MyReports')}
        >
          <Icon name="list" size={24} color="white" />
          <Text style={styles.actionButtonText}>My Reports</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};
```

#### 2. ReportScreen.tsx

```typescript
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  StyleSheet,
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import { ApiService } from '../services/ApiService';

const INCIDENT_TYPES = [
  { id: 'cyberbullying', label: 'Cyberbullying', color: '#ef4444' },
  { id: 'predator', label: 'Inappropriate Contact', color: '#f97316' },
  { id: 'inappropriate_content', label: 'Inappropriate Content', color: '#8b5cf6' },
  { id: 'privacy_violation', label: 'Privacy Violation', color: '#3b82f6' },
  { id: 'sos', label: 'Emergency (SOS)', color: '#dc2626' },
  { id: 'other', label: 'Other Safety Concern', color: '#6b7280' },
];

const ReportScreen: React.FC = ({ navigation }) => {
  const [selectedType, setSelectedType] = useState<string>('');
  const [description, setDescription] = useState('');
  const [platform, setPlatform] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [evidence, setEvidence] = useState<any[]>([]);

  const handleSubmit = async () => {
    if (!selectedType || !description.trim()) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      const report = {
        type: selectedType,
        description: description.trim(),
        platform,
        isAnonymous,
        evidence,
        severity: selectedType === 'sos' ? 'EMERGENCY' : 'MEDIUM',
      };

      const response = await ApiService.submitReport(report);
      
      Alert.alert(
        'Report Submitted',
        `Your report has been received. Report ID: ${response.reportId}`,
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to submit report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddEvidence = () => {
    launchImageLibrary({ mediaType: 'photo' }, (response) => {
      if (response.assets && response.assets[0]) {
        setEvidence(prev => [...prev, response.assets[0]]);
      }
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.sectionTitle}>What happened?</Text>
      
      {/* Incident Type Selection */}
      <View style={styles.typeSelection}>
        {INCIDENT_TYPES.map(type => (
          <TouchableOpacity
            key={type.id}
            style={[
              styles.typeButton,
              { borderColor: type.color },
              selectedType === type.id && { backgroundColor: type.color }
            ]}
            onPress={() => setSelectedType(type.id)}
          >
            <Text
              style={[
                styles.typeButtonText,
                selectedType === type.id && { color: 'white' }
              ]}
            >
              {type.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Description */}
      <Text style={styles.label}>Describe what happened *</Text>
      <TextInput
        style={styles.textArea}
        value={description}
        onChangeText={setDescription}
        placeholder="Tell us about the incident..."
        multiline
        numberOfLines={4}
      />

      {/* Platform */}
      <Text style={styles.label}>Where did this happen?</Text>
      <TextInput
        style={styles.input}
        value={platform}
        onChangeText={setPlatform}
        placeholder="e.g., Instagram, TikTok, WhatsApp"
      />

      {/* Evidence */}
      <TouchableOpacity style={styles.evidenceButton} onPress={handleAddEvidence}>
        <Icon name="attach-file" size={20} color="#6b7280" />
        <Text style={styles.evidenceButtonText}>Add Screenshot (Optional)</Text>
      </TouchableOpacity>

      {/* Anonymous Checkbox */}
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={() => setIsAnonymous(!isAnonymous)}
      >
        <View style={[styles.checkbox, isAnonymous && styles.checkedBox]}>
          {isAnonymous && <Icon name="check" size={16} color="white" />}
        </View>
        <Text style={styles.checkboxLabel}>Submit anonymously</Text>
      </TouchableOpacity>

      {/* Submit Button */}
      <TouchableOpacity
        style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
        onPress={handleSubmit}
        disabled={isSubmitting}
      >
        <Text style={styles.submitButtonText}>
          {isSubmitting ? 'Submitting...' : 'Submit Report'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};
```

#### 3. ApiService.ts

```typescript
const API_BASE_URL = 'https://your-safeguard-api.com/api';

interface ReportSubmission {
  type: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'EMERGENCY';
  description: string;
  platform?: string;
  evidence?: any[];
  isAnonymous: boolean;
}

export class ApiService {
  private static async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${await this.getAuthToken()}`,
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }

    return response.json();
  }

  static async submitReport(report: ReportSubmission): Promise<{ reportId: string }> {
    return this.request('/safety/reports', {
      method: 'POST',
      body: JSON.stringify(report),
    });
  }

  static async getMyReports(): Promise<IncidentReport[]> {
    return this.request('/safety/reports/my-reports');
  }

  static async getAuthToken(): Promise<string> {
    // Implementation depends on your auth system
    // For anonymous users, you might use device ID
    return AsyncStorage.getItem('auth_token') || 'anonymous';
  }
}
```

### Key Features Implementation

#### 1. Location Services

```typescript
// LocationService.ts
import Geolocation from '@react-native-community/geolocation';
import { PermissionsAndroid, Platform } from 'react-native';

export class LocationService {
  static async getCurrentLocation(): Promise<{lat: number, lng: number} | null> {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        return null;
      }
    }

    return new Promise((resolve) => {
      Geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        () => resolve(null),
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
      );
    });
  }
}
```

#### 2. Push Notifications

```typescript
// NotificationService.ts
import PushNotification from 'react-native-push-notification';

export class NotificationService {
  static configure() {
    PushNotification.configure({
      onNotification: function(notification) {
        if (notification.userInteraction) {
          // Handle notification tap
          this.handleNotificationTap(notification);
        }
      },
      permissions: {
        alert: true,
        badge: true,
        sound: true,
      },
      popInitialNotification: true,
      requestPermissions: Platform.OS === 'ios',
    });
  }

  static scheduleLocalNotification(title: string, message: string, date: Date) {
    PushNotification.localNotificationSchedule({
      title,
      message,
      date,
      allowWhileIdle: true,
      repeatType: 'day',
    });
  }

  static handleNotificationTap(notification: any) {
    // Navigate to appropriate screen based on notification type
    if (notification.data?.type === 'safety_alert') {
      // Navigate to safety alerts
    }
  }
}
```

### Security Considerations

1. **Data Encryption**: Encrypt sensitive data before storage
2. **Secure Communication**: Use HTTPS with certificate pinning
3. **Anonymous Reporting**: Implement proper anonymization
4. **Evidence Handling**: Secure upload and storage of screenshots
5. **Location Privacy**: Only collect location when necessary

### Platform-Specific Features

#### Android

```xml
<!-- android/app/src/main/AndroidManifest.xml -->
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-permission android:name="android.permission.CALL_PHONE" />
```

#### iOS

```xml
<!-- ios/SafeGuardMobile/Info.plist -->
<key>NSCameraUsageDescription</key>
<string>Camera access is needed to capture evidence of cyber safety incidents</string>
<key>NSLocationWhenInUseUsageDescription</key>
<string>Location helps us provide appropriate local resources and support</string>
<key>NSPhotoLibraryUsageDescription</key>
<string>Photo library access allows you to attach evidence to safety reports</string>
```

### Deployment

#### Android
```bash
# Generate signed APK
cd android
./gradlew assembleRelease
```

#### iOS
```bash
# Archive for App Store
npx react-native run-ios --configuration Release
```

### Integration with Dashboard

The mobile app integrates with the web dashboard through:

1. **Shared API**: Both apps use the same REST API endpoints
2. **Real-time Updates**: Reports submitted via mobile appear in dashboard
3. **Status Tracking**: Users can track report status across both platforms
4. **Data Synchronization**: User reports sync between mobile and web

This React Native implementation provides a comprehensive mobile solution for women and children to safely report cyber threats and get emergency assistance.