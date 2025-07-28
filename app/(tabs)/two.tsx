import React from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { Text } from '@/components/Themed';
import { router } from 'expo-router';
import Icon from '@expo/vector-icons/FontAwesome';

export default function MoreScreen() {
  const menuItems = [
    {
      title: 'Account Settings',
      subtitle: 'Manage your profile and preferences',
      icon: 'user',
      onPress: () => console.log('Navigate to account settings'),
    },
    {
      title: 'Categories',
      subtitle: 'Manage income and expense categories',
      icon: 'tags',
      onPress: () => console.log('Navigate to categories'),
    },
    {
      title: 'Reports',
      subtitle: 'View detailed financial reports',
      icon: 'bar-chart',
      onPress: () => console.log('Navigate to reports'),
    },
    {
      title: 'Export Data',
      subtitle: 'Export your transaction history',
      icon: 'download',
      onPress: () => console.log('Export data'),
    },
    {
      title: 'Backup & Sync',
      subtitle: 'Backup your data to cloud',
      icon: 'cloud',
      onPress: () => console.log('Navigate to backup'),
    },
    {
      title: 'Notifications',
      subtitle: 'Configure app notifications',
      icon: 'bell',
      onPress: () => console.log('Navigate to notifications'),
    },
    {
      title: 'Help & Support',
      subtitle: 'Get help and contact support',
      icon: 'question-circle',
      onPress: () => console.log('Navigate to help'),
    },
    {
      title: 'About',
      subtitle: 'App version and information',
      icon: 'info-circle',
      onPress: () => console.log('Navigate to about'),
    },
  ];

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-5">
        {/* Header */}
        <Text className="text-2xl font-bold text-gray-800 mb-6">More</Text>

        {/* Menu Items */}
        <View className="bg-white rounded-xl shadow-sm overflow-hidden">
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={item.title}
              className={`flex-row items-center p-4 ${
                index < menuItems.length - 1 ? 'border-b border-gray-100' : ''
              }`}
              onPress={item.onPress}
            >
              <View className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center mr-4">
                <Icon name={item.icon as any} size={18} color="#666" />
              </View>
              <View className="flex-1">
                <Text className="text-base font-medium text-gray-800 mb-1">
                  {item.title}
                </Text>
                <Text className="text-sm text-gray-500">
                  {item.subtitle}
                </Text>
              </View>
              <Icon name="chevron-right" size={16} color="#999" />
            </TouchableOpacity>
          ))}
        </View>

        {/* App Info */}
        <View className="mt-6 bg-white rounded-xl p-4 shadow-sm">
          <Text className="text-center text-gray-500 text-sm mb-2">TrackIt - Personal Finance</Text>
          <Text className="text-center text-gray-400 text-xs">Version 1.0.0</Text>
        </View>
      </View>
    </ScrollView>
  );
}
