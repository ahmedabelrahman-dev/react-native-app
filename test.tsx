import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import {
  ScrollView,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';

interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
  color: string;
}

export default function Index() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const features: Feature[] = [
    {
      id: '1',
      icon: 'rocket-launch',
      title: 'Get Started',
      description: 'Launch your next big idea',
      color: '#FF6B6B',
    },
    {
      id: '2',
      icon: 'lightning-bolt',
      title: 'Fast & Smooth',
      description: 'Optimized performance',
      color: '#4ECDC4',
    },
    {
      id: '3',
      icon: 'palette',
      title: 'Beautiful Design',
      description: 'Modern UI components',
      color: '#FFE66D',
    },
    {
      id: '4',
      icon: 'shield-check',
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security',
      color: '#95E1D3',
    },
  ];

  const backgroundColor = isDark ? '#151718' : '#fff';
  const textColor = isDark ? '#ECEDEE' : '#11181C';
  const secondaryTextColor = isDark ? '#9BA1A6' : '#687076';
  const cardBgColor = isDark ? '#232629' : '#f5f5f5';

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor }}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero Section */}
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          paddingHorizontal: 20,
          paddingTop: 60,
          paddingBottom: 40,
          borderBottomLeftRadius: 30,
          borderBottomRightRadius: 30,
        }}
      >
        <View style={{ marginBottom: 40 }}>
          <Text
            style={{
              fontSize: 44,
              fontWeight: '800',
              color: '#fff',
              marginBottom: 12,
            }}
          >
            Welcome Home
          </Text>
          <Text
            style={{
              fontSize: 16,
              color: 'rgba(255, 255, 255, 0.85)',
              lineHeight: 24,
            }}
          >
            Build amazing experiences with modern React Native components
          </Text>
        </View>

        <TouchableOpacity
          style={{
            backgroundColor: '#fff',
            paddingVertical: 14,
            paddingHorizontal: 28,
            borderRadius: 12,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 10,
          }}
        >
          <MaterialCommunityIcons name="play" size={20} color="#667eea" />
          <Text
            style={{
              marginLeft: 8,
              fontSize: 16,
              fontWeight: '600',
              color: '#667eea',
            }}
          >
            Explore Now
          </Text>
        </TouchableOpacity>
      </LinearGradient>

      {/* Stats Section */}
      <View
        style={{
          flexDirection: 'row',
          paddingHorizontal: 20,
          marginTop: 30,
          justifyContent: 'space-between',
        }}
      >
        <StatCard label="Users" value="10K+" />
        <StatCard label="Downloads" value="50K+" />
        <StatCard label="Rating" value="4.9★" />
      </View>

      {/* Features Section */}
      <View style={{ paddingHorizontal: 20, marginTop: 40, marginBottom: 20 }}>
        <Text
          style={{
            fontSize: 28,
            fontWeight: '700',
            color: textColor,
            marginBottom: 20,
          }}
        >
          Key Features
        </Text>

        {features.map((feature) => (
          <TouchableOpacity key={feature.id} style={{ marginBottom: 16 }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: cardBgColor,
                padding: 16,
                borderRadius: 16,
                borderLeftWidth: 4,
                borderLeftColor: feature.color,
              }}
            >
              <View
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 12,
                  backgroundColor: feature.color,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: 16,
                }}
              >
                <MaterialCommunityIcons
                  name={feature.icon as any}
                  size={24}
                  color="#fff"
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: '600',
                    color: textColor,
                    marginBottom: 4,
                  }}
                >
                  {feature.title}
                </Text>
                <Text
                  style={{
                    fontSize: 13,
                    color: secondaryTextColor,
                  }}
                >
                  {feature.description}
                </Text>
              </View>
              <MaterialCommunityIcons
                name="chevron-right"
                size={20}
                color={secondaryTextColor}
              />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* CTA Section */}
      <View
        style={{
          marginHorizontal: 20,
          marginVertical: 30,
          backgroundColor: isDark ? '#232629' : '#f0f0f0',
          padding: 24,
          borderRadius: 20,
          alignItems: 'center',
        }}
      >
        <MaterialCommunityIcons
          name="lightbulb-on"
          size={40}
          color="#FFE66D"
          style={{ marginBottom: 12 }}
        />
        <Text
          style={{
            fontSize: 20,
            fontWeight: '700',
            color: textColor,
            textAlign: 'center',
            marginBottom: 8,
          }}
        >
          Ready to Build?
        </Text>
        <Text
          style={{
            fontSize: 14,
            color: secondaryTextColor,
            textAlign: 'center',
            marginBottom: 16,
            lineHeight: 20,
          }}
        >
          Start creating beautiful, performant mobile apps today
        </Text>
        <TouchableOpacity
          style={{
            backgroundColor: '#667eea',
            paddingVertical: 12,
            paddingHorizontal: 32,
            borderRadius: 10,
            width: '100%',
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              color: '#fff',
              fontSize: 16,
              fontWeight: '600',
            }}
          >
            Get Started
          </Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View
        style={{
          paddingHorizontal: 20,
          paddingVertical: 20,
          borderTopWidth: 1,
          borderTopColor: isDark ? '#232629' : '#e0e0e0',
          marginTop: 20,
        }}
      >
        <Text
          style={{
            fontSize: 12,
            color: secondaryTextColor,
            textAlign: 'center',
            marginBottom: 8,
          }}
        >
          © 2026 Your App. All rights reserved.
        </Text>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            gap: 20,
          }}
        >
          <TouchableOpacity>
            <Text style={{ color: '#667eea', fontSize: 12, fontWeight: '500' }}>
              Privacy
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={{ color: '#667eea', fontSize: 12, fontWeight: '500' }}>
              Terms
            </Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={{ color: '#667eea', fontSize: 12, fontWeight: '500' }}>
              Contact
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

interface StatCardProps {
  label: string;
  value: string;
}

function StatCard({ label, value }: StatCardProps) {
  const isDark = useColorScheme() === 'dark';
  const bgColor = isDark ? '#232629' : '#f5f5f5';
  const textColor = isDark ? '#ECEDEE' : '#11181C';
  const secondaryColor = isDark ? '#9BA1A6' : '#687076';

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: bgColor,
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginHorizontal: 6,
      }}
    >
      <Text
        style={{
          fontSize: 20,
          fontWeight: '700',
          color: textColor,
          marginBottom: 4,
        }}
      >
        {value}
      </Text>
      <Text
        style={{
          fontSize: 12,
          color: secondaryColor,
          fontWeight: '500',
        }}
      >
        {label}
      </Text>
    </View>
  );
}
