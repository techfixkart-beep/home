import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { customerColors, customerSpacing } from '../customer/CustomerTheme';
import { Feather } from '@expo/vector-icons';

const HARDWARE_ITEMS = [
  {
    id: 's',
    name: 'FIXCOMMAND X1',
    subtitle: 'Agentic Edge AI',
    image: require('../../assets/4.jpeg'),
    description:
      'Compact edge system accelerated by NVIDIA AGX Jetson Orin for real-time AI in mobile and disconnected industrial deployments.',
    useCases: [
      'Detect, Analyze and Respond in Real Time',
      'Power Autonomous Machines & Smart IoT Systems',
      'Process Video, Audio & Sensor Data Without Cloud Dependency',
      'Operate Seamlessly in Remote, Rugged & Zero-Connectivity Environments',
    ],
    specs: [
      { label: 'GPU', value: '64GB, 2048 CUDA cores, up to 275 INT8 TOPS' },
      { label: 'CPU', value: 'Arm Cortex-A78AE cluster, up to 12 cores' },
      { label: 'Memory', value: 'Up to 64GB LPDDR5 (~204 GB/s)' },
      { label: 'Compute', value: 'Up to 5.3 TFLOPS FP32' },
      { label: 'Power Profile', value: 'Optimized edge profiles with configurable modes' },
    ],
  },
  {
    id: 'm',
    name: 'FIXCOMMAND X3',
    subtitle: 'Desktop Private AI',
    image: require('../../assets/3.png'),
    description:
      'Desktop-scale AI platform powered by NVIDIA Grace-Blackwell Superchip GB10 for secure enterprise workloads.',
    useCases: [
      'Run & Fine-Tune Large Language Models Locally',
      'Enable Secure AI Research & Development',
      'Accelerate Department Level Intelligence & Analytics',
      'Orchestrate Multi-Agent AI Workflows',
      'Perform High-Performance Multimodal Data Processing',
    ],
    specs: [
      { label: 'Architecture', value: 'NVIDIA Grace-Blackwell (GB10) Superchip' },
      { label: 'CPU', value: '20-core Arm Grace (10x Cortex-X925 + 10x Cortex-A725)' },
      { label: 'AI', value: 'Up to 1 PFLOP FP4, supports models up to 200B' },
      { label: 'Memory', value: '128GB unified memory' },
      { label: 'Storage/Network', value: 'Up to 4TB NVMe, NVIDIA ConnectX NIC' },
    ],
  },
  {
    id: 'xl',
    name: 'FIXCOMMAND X5',
    subtitle: 'Datacenter-Grade Private Agentic AI',
    image: require('../../assets/2.png'),
    description:
      'High-performance on-prem AI infrastructure for large-model inference, orchestration, governance, and mission-critical operations.',
    useCases: [
      'Establish a Secure, Centralized AI Operations Hub with Built In Governance & Compliance',
      'Automate Enterprise Workflows Using Intelligent AI Agents at Large Scale',
      'Deliver Real Time Intelligence, System-Wide Monitoring & Executive Decision Dashboards',
      'Execute Large Scale Model Inference & Fine Tuning Fully On Prem with Complete Control',
    ],
    specs: [
      { label: 'CPU', value: 'Intel Xeon W7-2575X, 22 cores / 44 threads' },
      { label: 'GPU', value: '2x NVIDIA RTX Pro 6000 Blackwell' },
      { label: 'Memory', value: '192GB ECC DDR5 (6x 32GB)' },
      { label: 'Storage', value: '2x 2TB SATA + 1TB PCIe NVMe SSD' },
      { label: 'Power/Network', value: '2000W PSU, dual-port X550 10GbE' },
    ],
  },
];

function SpecIcon({ index }) {
  const icons = ['cpu', 'database', 'hard-drive', 'wifi', 'activity', 'zap'];
  const iconName = icons[index % icons.length];
  return <Feather name={iconName} size={14} color={customerColors.primary} />;
}

export default function FixkoreScreen({ onBack, onBackToIndustry }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBackToIndustry || onBack}>
          <Feather name="arrow-left" size={24} color={customerColors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Fixkore</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>Fixkore</Text>
          <Text style={styles.heroSubtitle}>Edge to Datacenter AI Systems</Text>
          <Text style={styles.heroDesc}>
            Production-ready hardware stack for AI in manufacturing, from compact edge 
            deployments to private datacenter-grade systems.
          </Text>
        </View>

        {/* FixLogic Section */}
        <View style={styles.fixlogicCard}>
          <View style={styles.fixlogicBadge}>
            <Text style={styles.fixlogicBadgeText}>Core AI Platform</Text>
          </View>
          <Text style={styles.fixlogicTitle}>FixLogic</Text>
          <Text style={styles.fixlogicSubtitle}>
            The Intelligence Core Behind Our AI Systems
          </Text>
          <Text style={styles.fixlogicDesc}>
            FixLogic is our proprietary Large Language Model designed to transform operational 
            data into meaningful business intelligence. It enables smarter inventory control, 
            improved workforce efficiency, higher quality standards, and predictive asset reliability.
          </Text>
          <Text style={styles.fixlogicDesc2}>
            Securely deployed from edge to datacenter, FixLogic delivers scalable AI built 
            for enterprise-grade stability and long-term operational excellence.
          </Text>
        </View>

        {/* Hardware Products */}
        {HARDWARE_ITEMS.map((item) => (
          <View key={item.id} style={styles.hardwareCard}>
            <View style={styles.hardwareImageContainer}>
              <Image source={item.image} style={styles.hardwareImage} resizeMode="contain" />
            </View>
            
            <Text style={styles.hardwareName}>{item.name}</Text>
            <Text style={styles.hardwareSubtitle}>{item.subtitle}</Text>
            <Text style={styles.hardwareDesc}>{item.description}</Text>

            <View style={styles.useCasesContainer}>
              <Text style={styles.useCasesLabel}>Designed To:</Text>
              {item.useCases.map((useCase, index) => (
                <View key={index} style={styles.useCaseItem}>
                  <View style={styles.useCaseDot} />
                  <Text style={styles.useCaseText}>{useCase}</Text>
                </View>
              ))}
            </View>

            <View style={styles.specsContainer}>
              <Text style={styles.specsLabel}>Specifications</Text>
              {item.specs.map((spec, index) => (
                <View key={index} style={styles.specItem}>
                  <SpecIcon index={index} />
                  <Text style={styles.specText}>
                    <Text style={styles.specLabel}>{spec.label}: </Text>
                    {spec.value}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: customerColors.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: customerSpacing.md,
    paddingTop: customerSpacing.lg,
    paddingBottom: customerSpacing.md,
    backgroundColor: customerColors.card,
    borderBottomWidth: 1,
    borderBottomColor: customerColors.border,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: customerColors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: customerColors.text,
  },
  content: {
    flex: 1,
  },
  heroCard: {
    margin: customerSpacing.md,
    padding: customerSpacing.xl,
    backgroundColor: customerColors.card,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: customerColors.border,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: customerColors.text,
  },
  heroSubtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: customerColors.primary,
    marginTop: 4,
  },
  heroDesc: {
    fontSize: 14,
    color: customerColors.muted,
    lineHeight: 22,
    marginTop: 12,
  },
  fixlogicCard: {
    margin: customerSpacing.md,
    marginTop: 0,
    padding: customerSpacing.xl,
    backgroundColor: customerColors.card,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: customerColors.border,
  },
  fixlogicBadge: {
    alignSelf: 'flex-start',
    backgroundColor: customerColors.surface,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: customerColors.border,
    marginBottom: 12,
  },
  fixlogicBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: customerColors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  fixlogicTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: customerColors.text,
  },
  fixlogicSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: customerColors.primary,
    marginTop: 2,
  },
  fixlogicDesc: {
    fontSize: 13,
    color: customerColors.muted,
    lineHeight: 20,
    marginTop: 14,
  },
  fixlogicDesc2: {
    fontSize: 13,
    color: customerColors.muted,
    lineHeight: 20,
    marginTop: 8,
    opacity: 0.9,
  },
  hardwareCard: {
    margin: customerSpacing.md,
    marginTop: 0,
    padding: customerSpacing.lg,
    backgroundColor: customerColors.card,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: customerColors.border,
  },
  hardwareImageContainer: {
    height: 180,
    backgroundColor: customerColors.surface,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: customerColors.border,
  },
  hardwareImage: {
    width: '100%',
    height: '100%',
    padding: 20,
  },
  hardwareName: {
    fontSize: 22,
    fontWeight: '700',
    color: customerColors.text,
    marginTop: 16,
  },
  hardwareSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: customerColors.primary,
    marginTop: 2,
  },
  hardwareDesc: {
    fontSize: 13,
    color: customerColors.muted,
    lineHeight: 20,
    marginTop: 10,
  },
  useCasesContainer: {
    marginTop: 16,
    padding: 14,
    backgroundColor: customerColors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: customerColors.border,
  },
  useCasesLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: customerColors.muted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
  },
  useCaseItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  useCaseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: customerColors.primary,
    marginTop: 6,
    marginRight: 8,
  },
  useCaseText: {
    flex: 1,
    fontSize: 12,
    color: customerColors.text,
    lineHeight: 18,
  },
  specsContainer: {
    marginTop: 12,
    padding: 14,
    backgroundColor: customerColors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: customerColors.border,
  },
  specsLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: customerColors.muted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
  },
  specItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
    gap: 8,
  },
  specText: {
    flex: 1,
    fontSize: 12,
    color: customerColors.text,
    lineHeight: 18,
  },
  specLabel: {
    fontWeight: '700',
    color: customerColors.text,
  },
});

