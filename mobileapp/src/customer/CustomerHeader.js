import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, Linking, Modal, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { customerColors, customerSpacing } from './CustomerTheme';

const CATALOG_URL = 'https://www.thefixkart.com/catalog.pdf';
const WHATSAPP_NUMBER = '+918699466669';
const EMAIL_ADDRESS = 'info@thefixkart.com';

export default function CustomerHeader({
  query,
  onQueryChange,
  onLensPress,
  onLogin,
  onToggleMenu,
  isAuthenticated,
  onLogout,
  onOpenIndustry,
  onOpenFixkore,
}) {
  const [showSupportModal, setShowSupportModal] = useState(false);

  const handleWhatsApp = () => {
    setShowSupportModal(false);
    Linking.openURL(`https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}`);
  };

  const handleEmail = () => {
    setShowSupportModal(false);
    Linking.openURL(`mailto:${EMAIL_ADDRESS}`);
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.topRow}>
        <View style={styles.logoRow}>
          <TouchableOpacity style={styles.menuButton} onPress={onToggleMenu}>
            <Text style={styles.menuText}>☰</Text>
          </TouchableOpacity>
          <View>
            <Image source={require('../../assets/logo1.png')} style={styles.logoImage} />
            <Text style={styles.tagline}>Industrial Fasteners</Text>
          </View>
        </View>
        <View style={styles.actions}>
          {/* Support Button */}
          <TouchableOpacity 
            style={styles.supportButton} 
            onPress={() => setShowSupportModal(true)}
          >
            <Feather name="phone" size={16} color="#FFFFFF" />
          </TouchableOpacity>
          {isAuthenticated ? (
            <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
              <Text style={styles.logoutText}>Sign out</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.loginButton} onPress={onLogin}>
              <Text style={styles.loginText}>Sign in</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
      <View style={styles.searchWrap}>
        <Feather name="search" size={16} color={customerColors.muted} />
        <TextInput
          placeholder="Search products..."
          placeholderTextColor={customerColors.muted}
          value={query}
          onChangeText={onQueryChange}
          style={styles.search}
        />
        <TouchableOpacity style={styles.filterChip} onPress={onToggleMenu}>
          <Feather name="filter" size={14} color={customerColors.primary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterChip} onPress={onLensPress}>
          <Feather name="camera" size={14} color={customerColors.primary} />
        </TouchableOpacity>
      </View>
      
      {/* Quick Links - Small Navbar Below Search */}
      <View style={styles.quickLinksRow}>
        <TouchableOpacity 
          style={styles.quickLinkBtn}
          onPress={() => Linking.openURL(CATALOG_URL)}
        >
          <Feather name="download" size={14} color="#4caf50" />
          <Text style={styles.quickLinkLabel}>Catalog</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.quickLinkBtn}
          onPress={() => onOpenIndustry && onOpenIndustry()}
        >
          <Feather name="cpu" size={14} color="#2196f3" />
          <Text style={styles.quickLinkLabel}>Industry 4.0</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.quickLinkBtn}
          onPress={() => onOpenFixkore && onOpenFixkore()}
        >
          <Feather name="box" size={14} color="#ff9800" />
          <Text style={styles.quickLinkLabel}>Fixkore</Text>
        </TouchableOpacity>
      </View>

      {/* Support Modal */}
      <Modal
        visible={showSupportModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowSupportModal(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={() => setShowSupportModal(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Contact Support</Text>
            <TouchableOpacity style={styles.optionButton} onPress={handleWhatsApp}>
              <Feather name="message-circle" size={20} color="#25D366" />
              <Text style={styles.optionText}>WhatsApp</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionButton} onPress={handleEmail}>
              <Feather name="mail" size={20} color="#00529b" />
              <Text style={styles.optionText}>Email Support</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelButton} onPress={() => setShowSupportModal(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: customerColors.navbar || customerColors.primary,
    paddingTop: customerSpacing.lg,
    paddingBottom: customerSpacing.md,
    paddingHorizontal: customerSpacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: customerSpacing.md,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: customerSpacing.sm,
  },
  menuButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#FFFFFF22',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  logoImage: {
    width: 120,
    height: 28,
    resizeMode: 'contain',
  },
  tagline: { color: '#DDE6FF', fontSize: 10, fontWeight: '600' },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    flexShrink: 1,
  },
  loginButton: {
    backgroundColor: customerColors.accent,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  loginText: { color: customerColors.primaryDark, fontWeight: '700', fontSize: 11 },
  supportButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF33',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  logoutButton: {
    backgroundColor: '#FFFFFF33',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FFFFFF55',
  },
  logoutText: { color: '#FFFFFF', fontWeight: '700', fontSize: 11 },
  searchWrap: {
    backgroundColor: '#F7F9FF',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#E6ECFF',
  },
  search: {
    flex: 1,
    paddingHorizontal: 6,
    paddingVertical: 10,
    fontSize: 14,
    color: customerColors.text,
  },
  filterChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6ECFF',
  },
  quickLinksRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
    paddingVertical: 6,
  },
  quickLinkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFFFFF22',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FFFFFF33',
  },
  quickLinkLabel: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: customerColors.card,
    borderRadius: 16,
    padding: 20,
    width: '85%',
    maxWidth: 300,
    borderWidth: 1,
    borderColor: customerColors.border,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: customerColors.text,
    textAlign: 'center',
    marginBottom: 16,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 12,
    backgroundColor: customerColors.surface,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: customerColors.border,
  },
  optionText: {
    fontSize: 15,
    fontWeight: '600',
    color: customerColors.text,
  },
  cancelButton: {
    padding: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  cancelText: {
    fontSize: 14,
    fontWeight: '600',
    color: customerColors.muted,
  },
});
