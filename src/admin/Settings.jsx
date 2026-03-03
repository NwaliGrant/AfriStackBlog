/* eslint-disable no-unused-vars */
// src/admin/Settings.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  ChevronLeft, Save, Globe, Palette, Mail, Shield, 
  Search, Bell, Eye, EyeOff, Key, Users, Camera,
  Upload, Trash2, RefreshCw, CheckCircle, AlertCircle,
  Smartphone, Monitor, Moon, Sun, Type, Image as ImageIcon
} from "lucide-react";

// Import components
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

// Settings Section Component
function SettingsSection({ title, icon: Icon, children }) {
  return (
    <motion.div variants={fadeInUp}>
      <Card className="p-6 mb-6">
        <div className="flex items-center gap-3 mb-6 pb-3 border-b border-[#94A3B8]/20">
          <div className="p-2 bg-[#0E7490]/10 rounded-lg">
            <Icon className="h-5 w-5 text-[#0E7490]" />
          </div>
          <h2 className="text-xl font-bold text-[#0B1220] dark:text-[#F8FAFC]">{title}</h2>
        </div>
        {children}
      </Card>
    </motion.div>
  );
}

// Toggle Switch Component
function ToggleSwitch({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="font-medium text-[#0B1220] dark:text-[#F8FAFC]">{label}</p>
        {description && <p className="text-sm text-[#94A3B8]">{description}</p>}
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`relative w-12 h-6 rounded-full transition-colors ${
          checked ? 'bg-[#0E7490]' : 'bg-[#94A3B8]/30'
        }`}
      >
        <span
          className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
            checked ? 'translate-x-6' : ''
          }`}
        />
      </button>
    </div>
  );
}

// Input Field Component
function InputField({ label, type = "text", value, onChange, placeholder, helpText }) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-[#0B1220] dark:text-[#F8FAFC] mb-2">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0B1220] dark:text-[#F8FAFC] focus:outline-none focus:border-[#0E7490] dark:focus:border-[#22C55E] transition-colors"
      />
      {helpText && <p className="text-xs text-[#94A3B8] mt-1">{helpText}</p>}
    </div>
  );
}

// Textarea Field Component
function TextareaField({ label, value, onChange, placeholder, helpText }) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-[#0B1220] dark:text-[#F8FAFC] mb-2">
        {label}
      </label>
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows="4"
        className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0B1220] dark:text-[#F8FAFC] focus:outline-none focus:border-[#0E7490] dark:focus:border-[#22C55E] transition-colors"
      />
      {helpText && <p className="text-xs text-[#94A3B8] mt-1">{helpText}</p>}
    </div>
  );
}

// Select Field Component
function SelectField({ label, value, onChange, options }) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-[#0B1220] dark:text-[#F8FAFC] mb-2">
        {label}
      </label>
      <select
        value={value}
        onChange={onChange}
        className="w-full px-4 py-2 rounded-lg border border-[#94A3B8]/30 bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0B1220] dark:text-[#F8FAFC] focus:outline-none focus:border-[#0E7490] dark:focus:border-[#22C55E] transition-colors"
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  );
}

// Color Picker Component
function ColorPicker({ label, value, onChange }) {
  const colors = [
    "#0E7490", "#22C55E", "#0B1220", "#F8FAFC", "#94A3B8",
    "#EF4444", "#F59E0B", "#10B981", "#3B82F6", "#8B5CF6"
  ];

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-[#0B1220] dark:text-[#F8FAFC] mb-2">
        {label}
      </label>
      <div className="flex flex-wrap gap-2">
        {colors.map(color => (
          <button
            key={color}
            type="button"
            onClick={() => onChange(color)}
            className={`w-8 h-8 rounded-full border-2 transition-all ${
              value === color ? 'border-[#0E7490] scale-110' : 'border-transparent'
            }`}
            style={{ backgroundColor: color }}
          >
            {value === color && <CheckCircle className="h-4 w-4 text-white mx-auto" />}
          </button>
        ))}
      </div>
    </div>
  );
}

// Main Settings Component
export default function Settings() {
  const [activeTab, setActiveTab] = useState("general");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // General Settings
  const [general, setGeneral] = useState({
    siteName: "AfriStack",
    siteDescription: "Empowering African developers through quality tech content, tutorials, and community.",
    siteUrl: "https://afristack.com",
    siteEmail: "hello@afristack.com",
    postsPerPage: "9",
    dateFormat: "MMMM DD, YYYY",
    timezone: "Africa/Lagos"
  });

  // Appearance Settings
  const [appearance, setAppearance] = useState({
    primaryColor: "#0E7490",
    accentColor: "#22C55E",
    darkMode: "system",
    fontFamily: "Inter",
    headingFont: "Sora",
    showAuthor: true,
    showDate: true,
    showReadTime: true,
    showShareButtons: true
  });

  // SEO Settings
  const [seo, setSeo] = useState({
    metaTitle: "AfriStack - Tech Blog for African Developers",
    metaDescription: "Your go-to tech blog covering AI, web development, and emerging technologies — built by and for African developers.",
    metaKeywords: "tech blog, african developers, programming, web development, AI, machine learning",
    ogImage: "/og-image.jpg",
    twitterHandle: "@afristack",
    googleAnalytics: "UA-XXXXX-X",
    enableSitemap: true,
    enableRobots: true
  });

  // Email Settings
  const [email, setEmail] = useState({
    smtpHost: "smtp.gmail.com",
    smtpPort: "587",
    smtpUser: "noreply@afristack.com",
    smtpPassword: "********",
    fromEmail: "noreply@afristack.com",
    fromName: "AfriStack",
    enableNewsletter: true,
    enableNotifications: true
  });

  // Security Settings
  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    sessionTimeout: "30",
    passwordMinLength: "8",
    requireEmailVerification: true,
    enableCaptcha: true,
    allowRegistration: false,
    moderationRequired: true
  });

  const tabs = [
    { id: "general", label: "General", icon: Globe },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "seo", label: "SEO & Meta", icon: Search },
    { id: "email", label: "Email", icon: Mail },
    { id: "security", label: "Security", icon: Shield }
  ];

  const handleSave = () => {
    setSaving(true);
    // Simulate API call
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }, 1500);
  };

  const handleReset = () => {
    if (window.confirm("Reset all settings to default?")) {
      // Reset logic here
      console.log("Settings reset");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1220]"
    >
      {/* Header */}
      <header className="bg-white dark:bg-[#0B1220] border-b border-[#94A3B8]/20 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Link to="/admin/dashboard">
                <Button variant="ghost" size="sm">
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Back
                </Button>
              </Link>
              <h1 className="text-2xl font-bold">
                <span className="text-[#0E7490] dark:text-[#22C55E]">Settings</span>
              </h1>
            </div>
            
            <div className="flex items-center gap-3">
              {saved && (
                <div className="flex items-center gap-2 text-green-500 bg-green-500/10 px-3 py-1 rounded-full">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm">Saved!</span>
                </div>
              )}
              
              <Button variant="outline" size="sm" onClick={handleReset}>
                Reset
              </Button>
              
              <Button size="sm" className="gap-2" onClick={handleSave} disabled={saving}>
                {saving ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    Save Changes
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#0E7490] text-white'
                    : 'bg-[#F8FAFC] dark:bg-[#0B1220] text-[#94A3B8] hover:text-[#0E7490] border border-[#94A3B8]/20'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* General Settings */}
          {activeTab === "general" && (
            <SettingsSection title="General Settings" icon={Globe}>
              <div className="grid md:grid-cols-2 gap-6">
                <InputField
                  label="Site Name"
                  value={general.siteName}
                  onChange={(e) => setGeneral({ ...general, siteName: e.target.value })}
                  placeholder="AfriStack"
                />
                <InputField
                  label="Site URL"
                  type="url"
                  value={general.siteUrl}
                  onChange={(e) => setGeneral({ ...general, siteUrl: e.target.value })}
                  placeholder="https://afristack.com"
                />
                <InputField
                  label="Contact Email"
                  type="email"
                  value={general.siteEmail}
                  onChange={(e) => setGeneral({ ...general, siteEmail: e.target.value })}
                  placeholder="hello@afristack.com"
                />
                <InputField
                  label="Posts Per Page"
                  type="number"
                  value={general.postsPerPage}
                  onChange={(e) => setGeneral({ ...general, postsPerPage: e.target.value })}
                  placeholder="9"
                />
                <SelectField
                  label="Date Format"
                  value={general.dateFormat}
                  onChange={(e) => setGeneral({ ...general, dateFormat: e.target.value })}
                  options={[
                    { value: "MMMM DD, YYYY", label: "February 27, 2026" },
                    { value: "MM/DD/YYYY", label: "02/27/2026" },
                    { value: "DD/MM/YYYY", label: "27/02/2026" },
                    { value: "YYYY-MM-DD", label: "2026-02-27" }
                  ]}
                />
                <SelectField
                  label="Timezone"
                  value={general.timezone}
                  onChange={(e) => setGeneral({ ...general, timezone: e.target.value })}
                  options={[
                    { value: "Africa/Lagos", label: "Lagos, Nigeria (WAT)" },
                    { value: "Africa/Nairobi", label: "Nairobi, Kenya (EAT)" },
                    { value: "Africa/Johannesburg", label: "Johannesburg, SA (SAST)" },
                    { value: "Africa/Cairo", label: "Cairo, Egypt (EET)" }
                  ]}
                />
              </div>
              <TextareaField
                label="Site Description"
                value={general.siteDescription}
                onChange={(e) => setGeneral({ ...general, siteDescription: e.target.value })}
                placeholder="Empowering African developers through quality tech content..."
                helpText="This will be used in meta descriptions and social shares"
              />
            </SettingsSection>
          )}

          {/* Appearance Settings */}
          {activeTab === "appearance" && (
            <SettingsSection title="Appearance Settings" icon={Palette}>
              <div className="grid md:grid-cols-2 gap-6">
                <ColorPicker
                  label="Primary Color"
                  value={appearance.primaryColor}
                  onChange={(color) => setAppearance({ ...appearance, primaryColor: color })}
                />
                <ColorPicker
                  label="Accent Color"
                  value={appearance.accentColor}
                  onChange={(color) => setAppearance({ ...appearance, accentColor: color })}
                />
                <SelectField
                  label="Dark Mode"
                  value={appearance.darkMode}
                  onChange={(e) => setAppearance({ ...appearance, darkMode: e.target.value })}
                  options={[
                    { value: "light", label: "Light Only" },
                    { value: "dark", label: "Dark Only" },
                    { value: "system", label: "Follow System" }
                  ]}
                />
                <SelectField
                  label="Body Font"
                  value={appearance.fontFamily}
                  onChange={(e) => setAppearance({ ...appearance, fontFamily: e.target.value })}
                  options={[
                    { value: "Inter", label: "Inter" },
                    { value: "Roboto", label: "Roboto" },
                    { value: "Open Sans", label: "Open Sans" },
                    { value: "Lato", label: "Lato" }
                  ]}
                />
                <SelectField
                  label="Heading Font"
                  value={appearance.headingFont}
                  onChange={(e) => setAppearance({ ...appearance, headingFont: e.target.value })}
                  options={[
                    { value: "Sora", label: "Sora" },
                    { value: "Space Grotesk", label: "Space Grotesk" },
                    { value: "Montserrat", label: "Montserrat" },
                    { value: "Poppins", label: "Poppins" }
                  ]}
                />
              </div>

              <div className="mt-4 space-y-2">
                <ToggleSwitch
                  label="Show Author"
                  description="Display author name on blog posts"
                  checked={appearance.showAuthor}
                  onChange={(checked) => setAppearance({ ...appearance, showAuthor: checked })}
                />
                <ToggleSwitch
                  label="Show Date"
                  description="Display publication date on blog posts"
                  checked={appearance.showDate}
                  onChange={(checked) => setAppearance({ ...appearance, showDate: checked })}
                />
                <ToggleSwitch
                  label="Show Read Time"
                  description="Display estimated reading time"
                  checked={appearance.showReadTime}
                  onChange={(checked) => setAppearance({ ...appearance, showReadTime: checked })}
                />
                <ToggleSwitch
                  label="Show Share Buttons"
                  description="Display social sharing buttons on blog posts"
                  checked={appearance.showShareButtons}
                  onChange={(checked) => setAppearance({ ...appearance, showShareButtons: checked })}
                />
              </div>
            </SettingsSection>
          )}

          {/* SEO Settings */}
          {activeTab === "seo" && (
            <SettingsSection title="SEO Settings" icon={Search}>
              <InputField
                label="Meta Title"
                value={seo.metaTitle}
                onChange={(e) => setSeo({ ...seo, metaTitle: e.target.value })}
                placeholder="AfriStack - Tech Blog for African Developers"
                helpText="Recommended length: 50-60 characters"
              />
              <TextareaField
                label="Meta Description"
                value={seo.metaDescription}
                onChange={(e) => setSeo({ ...seo, metaDescription: e.target.value })}
                placeholder="Your go-to tech blog covering AI, web development..."
                helpText="Recommended length: 150-160 characters"
              />
              <InputField
                label="Meta Keywords"
                value={seo.metaKeywords}
                onChange={(e) => setSeo({ ...seo, metaKeywords: e.target.value })}
                placeholder="tech blog, african developers, programming"
                helpText="Comma separated keywords"
              />
              <InputField
                label="OG Image URL"
                value={seo.ogImage}
                onChange={(e) => setSeo({ ...seo, ogImage: e.target.value })}
                placeholder="/og-image.jpg"
                helpText="Image for social media shares (1200x630 recommended)"
              />
              <InputField
                label="Twitter Handle"
                value={seo.twitterHandle}
                onChange={(e) => setSeo({ ...seo, twitterHandle: e.target.value })}
                placeholder="@afristack"
              />
              <InputField
                label="Google Analytics ID"
                value={seo.googleAnalytics}
                onChange={(e) => setSeo({ ...seo, googleAnalytics: e.target.value })}
                placeholder="UA-XXXXX-X"
              />
              <div className="mt-4 space-y-2">
                <ToggleSwitch
                  label="Generate Sitemap"
                  description="Automatically generate sitemap.xml"
                  checked={seo.enableSitemap}
                  onChange={(checked) => setSeo({ ...seo, enableSitemap: checked })}
                />
                <ToggleSwitch
                  label="Enable robots.txt"
                  description="Generate robots.txt file"
                  checked={seo.enableRobots}
                  onChange={(checked) => setSeo({ ...seo, enableRobots: checked })}
                />
              </div>
            </SettingsSection>
          )}

          {/* Email Settings */}
          {activeTab === "email" && (
            <SettingsSection title="Email Settings" icon={Mail}>
              <div className="grid md:grid-cols-2 gap-6">
                <InputField
                  label="SMTP Host"
                  value={email.smtpHost}
                  onChange={(e) => setEmail({ ...email, smtpHost: e.target.value })}
                  placeholder="smtp.gmail.com"
                />
                <InputField
                  label="SMTP Port"
                  value={email.smtpPort}
                  onChange={(e) => setEmail({ ...email, smtpPort: e.target.value })}
                  placeholder="587"
                />
                <InputField
                  label="SMTP Username"
                  value={email.smtpUser}
                  onChange={(e) => setEmail({ ...email, smtpUser: e.target.value })}
                  placeholder="noreply@afristack.com"
                />
                <InputField
                  label="SMTP Password"
                  type="password"
                  value={email.smtpPassword}
                  onChange={(e) => setEmail({ ...email, smtpPassword: e.target.value })}
                  placeholder="********"
                />
                <InputField
                  label="From Email"
                  type="email"
                  value={email.fromEmail}
                  onChange={(e) => setEmail({ ...email, fromEmail: e.target.value })}
                  placeholder="noreply@afristack.com"
                />
                <InputField
                  label="From Name"
                  value={email.fromName}
                  onChange={(e) => setEmail({ ...email, fromName: e.target.value })}
                  placeholder="AfriStack"
                />
              </div>
              <div className="mt-4 space-y-2">
                <ToggleSwitch
                  label="Enable Newsletter"
                  description="Allow users to subscribe to newsletter"
                  checked={email.enableNewsletter}
                  onChange={(checked) => setEmail({ ...email, enableNewsletter: checked })}
                />
                <ToggleSwitch
                  label="Email Notifications"
                  description="Send email notifications for new comments"
                  checked={email.enableNotifications}
                  onChange={(checked) => setEmail({ ...email, enableNotifications: checked })}
                />
              </div>
            </SettingsSection>
          )}

          {/* Security Settings */}
          {activeTab === "security" && (
            <SettingsSection title="Security Settings" icon={Shield}>
              <div className="grid md:grid-cols-2 gap-6">
                <InputField
                  label="Session Timeout (minutes)"
                  type="number"
                  value={security.sessionTimeout}
                  onChange={(e) => setSecurity({ ...security, sessionTimeout: e.target.value })}
                  placeholder="30"
                />
                <InputField
                  label="Minimum Password Length"
                  type="number"
                  value={security.passwordMinLength}
                  onChange={(e) => setSecurity({ ...security, passwordMinLength: e.target.value })}
                  placeholder="8"
                />
              </div>
              <div className="mt-4 space-y-2">
                <ToggleSwitch
                  label="Two-Factor Authentication"
                  description="Require 2FA for admin accounts"
                  checked={security.twoFactorAuth}
                  onChange={(checked) => setSecurity({ ...security, twoFactorAuth: checked })}
                />
                <ToggleSwitch
                  label="Require Email Verification"
                  description="Verify email addresses before allowing login"
                  checked={security.requireEmailVerification}
                  onChange={(checked) => setSecurity({ ...security, requireEmailVerification: checked })}
                />
                <ToggleSwitch
                  label="Enable CAPTCHA"
                  description="Add CAPTCHA to contact and comment forms"
                  checked={security.enableCaptcha}
                  onChange={(checked) => setSecurity({ ...security, enableCaptcha: checked })}
                />
                <ToggleSwitch
                  label="Allow Public Registration"
                  description="Allow users to register accounts"
                  checked={security.allowRegistration}
                  onChange={(checked) => setSecurity({ ...security, allowRegistration: checked })}
                />
                <ToggleSwitch
                  label="Comment Moderation"
                  description="Require approval for new comments"
                  checked={security.moderationRequired}
                  onChange={(checked) => setSecurity({ ...security, moderationRequired: checked })}
                />
              </div>
            </SettingsSection>
          )}
        </motion.div>

        {/* Save Bar (Sticky at bottom) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="sticky bottom-4 mt-8 bg-white dark:bg-[#0B1220] border border-[#94A3B8]/20 rounded-lg p-4 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-5 w-5 text-[#94A3B8]" />
              <p className="text-sm text-[#94A3B8]">
                Changes are saved locally. Click "Save Changes" to make them permanent.
              </p>
            </div>
            <Button onClick={handleSave} disabled={saving} className="gap-2">
              {saving ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </motion.div>
      </main>
    </motion.div>
  );
}
