import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { customerColors, customerSpacing } from '../customer/CustomerTheme';
import { Feather } from '@expo/vector-icons';

const pillars = [
  {
    title: 'Quality Inspection',
    body: 'Vision models detect dimensional errors, surface defects, and packaging issues during production instead of post-production.',
    image: require('../../assets/qualinspec.webp'),
  },
  {
    title: 'Safety Monitoring',
    body: 'Real-time scene analysis checks PPE usage, restricted-zone access, and unsafe motion around active equipment.',
    image: require('../../assets/worksafe.png'),
  },
  {
    title: 'Process Optimization',
    body: 'Continuous visual tracking highlights bottlenecks, cycle-time drift, and line performance losses.',
    image: require('../../assets/process-card.jpg'),
  },
];

const useCases = [
  {
    title: 'Decrease Unplanned Downtime',
    description: 'AI-powered monitoring predicts failures early, helping teams intervene before critical stoppages impact production.',
    image: require('../../assets/predic.png'),
  },
  {
    title: 'Avoid Reputation-Damaging Outages',
    description: 'Anomaly detection and continuous diagnostics reduce unexpected breakdowns and improve service reliability.',
    image: require('../../assets/predict-ai-damaging-outages.png'),
  },
  {
    title: 'Improve Employee Productivity',
    description: 'Smarter workflows and real-time insights help operators focus on high-value tasks with fewer manual checks.',
    image: require('../../assets/emplye.png'),
  },
  {
    title: 'Reduce Field Service Costs',
    description: 'Remote diagnostics and condition-based service planning reduce unnecessary visits and maintenance overhead.',
    image: require('../../assets/1.png'),
  },
  {
    title: 'Increase Asset Quality',
    description: 'Unified dashboards track health and performance across assets, extending lifecycle and improving utilization.',
    image: require('../../assets/assetqual.png'),
  },
  {
    title: 'Improve Worker Safety',
    description: 'Vision-led safety checks in hazardous zones strengthen compliance, reduce risk exposure, and support safer operations.',
    image: require('../../assets/safety.webp'),
  },
  {
    title: 'Enhancing Worker Safety in Robotic Cells',
    description: 'Integrated machine vision with robotics helps detect intrusion events and enforce safe zones around robotic cells.',
    image: require('../../assets/defect_detect.png'),
  },
  {
    title: 'Workforce Safety',
    description: 'Real-time monitoring and tracking reduce hazards across factories, construction zones, and industrial sites.',
    image: require('../../assets/worksafe.png'),
  },
  {
    title: 'Security Enhancement',
    description: 'Video intelligence enhances visibility and incident response across warehouses, plants, and commercial campuses.',
    image: require('../../assets/securityenhance.png'),
  },
  {
    title: 'Quality Control',
    description: 'Automated object detection and classification improve consistency and accelerate root-cause discovery in production.',
    image: require('../../assets/qualcontrol.jpg'),
  },
  {
    title: 'Audience / Visitor Analytics',
    description: 'Behavior and footfall analytics support queue management, anomaly detection, and visitor experience optimization.',
    image: require('../../assets/visiter.png'),
  },
  {
    title: 'Energy Management',
    description: 'Optimize plant energy consumption with AI-driven insights for higher efficiency and lower operating costs.',
    image: require('../../assets/mans.png'),
  },
  {
    title: 'Reduce Carbon Emission',
    description: 'Improve resource efficiency and sustainability by tracking emission-heavy operations and reducing wasteful patterns.',
    image: require('../../assets/reducecarbon.jpg'),
  },
  {
    title: 'Energy Asset Monitoring',
    description: 'Continuously monitor critical power assets for early anomaly detection and predictive maintenance planning.',
    image: require('../../assets/energyasset.png'),
  },
  {
    title: 'Inventory Optimization',
    description: 'Gain supply-chain visibility to reduce stock costs while improving inventory availability and turnover.',
    image: require('../../assets/spot-inventory-optimization.png'),
  },
  {
    title: 'Fleet Planning',
    description: 'Improve fleet utilization and route efficiency with real-time status intelligence and proactive planning.',
    image: require('../../assets/fleet.png'),
  },
  {
    title: 'Warehouse Optimization',
    description: 'Streamline warehouse operations through smarter planning, movement visibility, and workload balancing.',
    image: require('../../assets/warehouseoptimize.png'),
  },
  {
    title: 'Predictive Maintenance',
    description: 'IoT and vision-based condition tracking generates maintenance timelines that reduce breakdowns and downtime.',
    image: require('../../assets/predic.png'),
  },
];

const outcomes = [
  { title: 'Lower Rejection and Rework Rates', detail: 'Improve first-pass quality with early defect detection and consistent inspection decisions.' },
  { title: 'Reduced Unplanned Downtime', detail: 'Detect anomalies sooner and schedule corrective actions before breakdowns affect production.' },
  { title: 'Improved Traceability Across Operations', detail: 'Maintain complete event trails from inspection to dispatch for better control and compliance.' },
  { title: 'Faster Root-Cause Analysis', detail: 'Use visual evidence and timeline data to quickly isolate process bottlenecks and failure points.' },
  { title: 'Higher OEE and Throughput Stability', detail: 'Stabilize line performance with real-time monitoring, alerts, and continuous optimization loops.' },
];

const metrics = [
  { label: 'Inspection Accuracy', value: '99%+' },
  { label: 'Downtime Impact', value: '-25%' },
  { label: 'Defect Escapes', value: '-40%' },
];

export default function Industry40Screen({ onBack, onOpenFixkore }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBack}>
          <Feather name="arrow-left" size={24} color={customerColors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Industry 4.0</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroCard}>
          <Text style={styles.heroLabel}>Industry 4.0</Text>
          <Text style={styles.heroTitle}>AI in Manufacturing</Text>
          <Text style={styles.heroDesc}>
            Industry 4.0 combines connected machines, real-time data, and AI-driven decisions. 
            Computer vision plays a central role by turning visual production signals into 
            immediate actions for quality, safety, and productivity.
          </Text>
          <View style={styles.metricsRow}>
            {metrics.map((metric, index) => (
              <View key={index} style={styles.metricItem}>
                <Text style={styles.metricValue}>{metric.value}</Text>
                <Text style={styles.metricLabel}>{metric.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* How It Works */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How It Works</Text>
          <Text style={styles.sectionDesc}>
            Cameras and sensors capture continuous visual data from lines, workstations, and 
            machine interfaces. AI models on edge devices analyze this stream in milliseconds 
            to identify defects, non-compliance, and anomalies.
          </Text>
        </View>

        {/* Core Applications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Core Applications</Text>
          <View style={styles.pillarsContainer}>
            {pillars.map((item, index) => (
              <View key={index} style={styles.pillarCard}>
                <Image source={item.image} style={styles.pillarImage} resizeMode="cover" />
                <View style={styles.pillarContent}>
                  <View style={styles.pillarBadge}>
                    <Text style={styles.pillarBadgeText}>{item.title}</Text>
                  </View>
                  <Text style={styles.pillarBody}>{item.body}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Use Cases - All 18 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Use Cases</Text>
          <Text style={styles.sectionSubtitle}>
            Practical outcomes delivered by computer vision and Industry 4.0 intelligence.
          </Text>
          
          <View style={styles.useCasesGrid}>
            {useCases.map((item, index) => (
              <View key={index} style={styles.useCaseCard}>
                <Image source={item.image} style={styles.useCaseImage} resizeMode="cover" />
                <View style={styles.useCaseContent}>
                  <Text style={styles.useCaseTitle}>{item.title}</Text>
                  <Text style={styles.useCaseDesc}>{item.description}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Business Outcomes */}
        <View style={styles.outcomesSection}>
          <View style={styles.outcomesHeader}>
            <Feather name="camera" size={20} color="#FFFFFF" />
            <Text style={styles.outcomesTitle}>Business Outcomes</Text>
          </View>
          {outcomes.map((outcome, index) => (
            <View key={index} style={styles.outcomeCard}>
              <Text style={styles.outcomeTitle}>{outcome.title}</Text>
              <Text style={styles.outcomeDetail}>{outcome.detail}</Text>
            </View>
          ))}
        </View>

        {/* CTA */}
        <TouchableOpacity style={styles.ctaButton} onPress={onOpenFixkore}>
          <Text style={styles.ctaButtonText}>Explore Hardware</Text>
          <Feather name="arrow-right" size={20} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: customerColors.bg },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: customerSpacing.md, paddingTop: customerSpacing.lg + 20, paddingBottom: customerSpacing.sm,
    backgroundColor: customerColors.card, borderBottomWidth: 1, borderBottomColor: customerColors.border,
  },
  backButton: { width: 36, height: 36, borderRadius: 18, backgroundColor: customerColors.surface, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: customerColors.text },
  content: { flex: 1, paddingHorizontal: customerSpacing.sm },
  heroCard: { marginTop: customerSpacing.md, padding: customerSpacing.md, backgroundColor: customerColors.card, borderRadius: 16, borderWidth: 1, borderColor: customerColors.border },
  heroLabel: { fontSize: 11, fontWeight: '700', color: customerColors.primary, letterSpacing: 1, textTransform: 'uppercase' },
  heroTitle: { fontSize: 22, fontWeight: '800', color: customerColors.text, marginTop: 4 },
  heroDesc: { fontSize: 13, color: customerColors.muted, lineHeight: 20, marginTop: 8 },
  metricsRow: { flexDirection: 'row', marginTop: 14, gap: 8 },
  metricItem: { flex: 1, backgroundColor: customerColors.surface, borderRadius: 12, padding: 10, alignItems: 'center', borderWidth: 1, borderColor: customerColors.border },
  metricValue: { fontSize: 16, fontWeight: '800', color: customerColors.primary },
  metricLabel: { fontSize: 8, color: customerColors.muted, marginTop: 2, textAlign: 'center', textTransform: 'uppercase' },
  section: { marginTop: customerSpacing.md },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: customerColors.text, marginBottom: 4, paddingHorizontal: customerSpacing.xs },
  sectionSubtitle: { fontSize: 12, color: customerColors.muted, marginBottom: 12, paddingHorizontal: customerSpacing.xs },
  sectionDesc: { fontSize: 13, color: customerColors.muted, lineHeight: 20, paddingHorizontal: customerSpacing.xs },
  pillarCard: { backgroundColor: customerColors.card, borderRadius: 14, overflow: 'hidden', marginBottom: 10, borderWidth: 1, borderColor: customerColors.border, flexDirection: 'row' },
  pillarImage: { width: 80, height: '100%', minHeight: 80 },
  pillarContent: { flex: 1, padding: 10 },
  pillarBadge: { alignSelf: 'flex-start', backgroundColor: customerColors.surface, borderRadius: 12, paddingHorizontal: 8, paddingVertical: 4, borderWidth: 1, borderColor: customerColors.border, marginBottom: 6 },
  pillarBadgeText: { fontSize: 10, fontWeight: '700', color: customerColors.primary },
  pillarBody: { fontSize: 11, color: customerColors.muted, lineHeight: 16 },
  pillarsContainer: { gap: 10 },
  useCasesGrid: { gap: 10 },
  useCaseCard: { backgroundColor: customerColors.card, borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor: customerColors.border, marginBottom: 2 },
  useCaseImage: { width: '100%', height: 120 },
  useCaseContent: { padding: 12 },
  useCaseTitle: { fontSize: 14, fontWeight: '700', color: customerColors.text },
  useCaseDesc: { fontSize: 11, color: customerColors.muted, marginTop: 4, lineHeight: 16 },
  outcomesSection: { marginTop: customerSpacing.md, padding: customerSpacing.md, backgroundColor: '#0f2243', borderRadius: 16 },
  outcomesHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  outcomesTitle: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  outcomeCard: { backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: 12, marginTop: 8, borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)' },
  outcomeTitle: { fontSize: 13, fontWeight: '600', color: '#FFFFFF' },
  outcomeDetail: { fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 4, lineHeight: 16 },
  ctaButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: customerSpacing.md, paddingVertical: 14, backgroundColor: customerColors.primary, borderRadius: 25, marginBottom: 30 },
  ctaButtonText: { fontSize: 15, fontWeight: '700', color: '#FFFFFF' },
});

