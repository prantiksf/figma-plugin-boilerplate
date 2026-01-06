/**
 * Example Plugin App
 * 
 * This demonstrates how to use the design system components
 * and message passing utilities in a Figma plugin.
 */

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Camera, 
  User, 
  Layers, 
  Plus, 
  Settings, 
  RefreshCw 
} from 'lucide-react';

// Import from design system
import { 
  Button, 
  Input, 
  Select, 
  Toggle, 
  Checkbox,
  Badge, 
  BadgeGroup,
  Tabs, 
  TabPanel,
  Modal,
  Spinner,
  TextArea,
} from './design-system/components';

// Import messaging utilities
import { 
  sendToPlugin, 
  onPluginMessage, 
  usePluginMessageType 
} from './lib/messaging';

// Tab configuration
const tabs = [
  { id: 'main', label: 'Main', icon: <Layers className="w-4 h-4" /> },
  { id: 'capture', label: 'Capture', icon: <Camera className="w-4 h-4" /> },
  { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
];

export function App() {
  // State
  const [activeTab, setActiveTab] = useState('main');
  const [userName, setUserName] = useState('Loading...');
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [showModal, setShowModal] = useState(false);
  
  // Form state for demo
  const [patternName, setPatternName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCloud, setSelectedCloud] = useState('');
  const [tags, setTags] = useState<string[]>(['Design Pattern', 'UI Component']);
  const [autoSave, setAutoSave] = useState(true);
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Listen for user info
  const userInfo = usePluginMessageType('USER_INFO');
  
  useEffect(() => {
    if (userInfo?.name) {
      setUserName(userInfo.name);
    }
  }, [userInfo]);

  // Listen for screenshot results
  useEffect(() => {
    return onPluginMessage((msg) => {
      if (msg.type === 'SCREENSHOT_RESULT') {
        setIsCapturing(false);
        if (msg.base64) {
          setScreenshot(msg.base64);
        } else if (msg.error) {
          alert(msg.error);
        }
      }
    });
  }, []);

  // Request user info on mount
  useEffect(() => {
    sendToPlugin({ type: 'GET_USER_INFO' });
  }, []);

  // Handlers
  const handleCapture = useCallback(() => {
    setIsCapturing(true);
    sendToPlugin({ type: 'CAPTURE_SCREENSHOT' });
  }, []);

  const handleInsertFrame = useCallback(() => {
    sendToPlugin({
      type: 'INSERT_FRAME',
      data: {
        name: patternName || 'New Pattern',
        title: patternName || 'Hello!',
      },
    });
  }, [patternName]);

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  // Cloud options for Select demo
  const cloudOptions = [
    { value: 'sales', label: 'Sales Cloud' },
    { value: 'service', label: 'Service Cloud' },
    { value: 'marketing', label: 'Marketing Cloud' },
    { value: 'commerce', label: 'Commerce Cloud' },
    { value: 'experience', label: 'Experience Cloud' },
  ];

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-3 py-2 border-b border-neutral-200 bg-neutral-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 text-white rounded-lg flex items-center justify-center font-bold text-sm">
            FP
          </div>
          <div>
            <h1 className="text-sm font-semibold text-neutral-900">
              My Plugin
            </h1>
            <p className="text-xs text-neutral-500">
              Design System Demo
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="info" size="sm">
            <User className="w-3 h-3 mr-1" />
            {userName}
          </Badge>
        </div>
      </header>

      {/* Tabs */}
      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        variant="underline"
        fullWidth
      />

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-3">
        {/* Main Tab */}
        <TabPanel tabId="main" activeTab={activeTab}>
          <div className="flex flex-col gap-4">
            <div className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl">
              <h2 className="text-md font-semibold text-neutral-900 mb-1">
                Welcome to the Plugin! 
              </h2>
              <p className="text-sm text-neutral-600">
                This is a demo of the design system components. 
                Try out the different tabs to see all the components in action.
              </p>
            </div>

            {/* Form Demo */}
            <div className="flex flex-col gap-3">
              <Input
                label="Pattern Name"
                placeholder="Enter pattern name"
                value={patternName}
                onChange={(e) => setPatternName(e.target.value)}
                fullWidth
              />

              <Select
                label="Cloud Product"
                options={cloudOptions}
                value={selectedCloud}
                onChange={(e) => setSelectedCloud(e.target.value)}
                placeholder="Select a cloud"
                fullWidth
              />

              <TextArea
                label="Description"
                placeholder="Describe this pattern..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                fullWidth
              />

              {/* Tags */}
              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-neutral-700">Tags</span>
                <BadgeGroup gap="sm">
                  {tags.map((tag) => (
                    <Badge 
                      key={tag} 
                      variant="primary" 
                      removable 
                      onRemove={() => removeTag(tag)}
                    >
                      {tag}
                    </Badge>
                  ))}
                  <Button 
                    variant="ghost" 
                    size="sm"
                    leftIcon={<Plus className="w-3 h-3" />}
                    onClick={() => setTags([...tags, `Tag ${tags.length + 1}`])}
                  >
                    Add
                  </Button>
                </BadgeGroup>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <Button 
                  variant="primary" 
                  onClick={handleInsertFrame}
                  disabled={!patternName}
                  fullWidth
                >
                  Insert Frame
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setShowModal(true)}
                >
                  Preview
                </Button>
              </div>
            </div>
          </div>
        </TabPanel>

        {/* Capture Tab */}
        <TabPanel tabId="capture" activeTab={activeTab}>
          <div className="flex flex-col gap-4">
            <div className="p-4 border border-dashed border-neutral-300 rounded-xl bg-neutral-50 text-center">
              {screenshot ? (
                <img 
                  src={screenshot} 
                  alt="Captured screenshot" 
                  className="max-w-full rounded-lg shadow-md"
                />
              ) : (
                <div className="py-8">
                  <Camera className="w-12 h-12 mx-auto text-neutral-300 mb-3" />
                  <p className="text-sm text-neutral-500">
                    Select a frame in Figma, then click capture
                  </p>
                </div>
              )}
            </div>

            <Button
              variant="primary"
              leftIcon={isCapturing ? undefined : <Camera className="w-4 h-4" />}
              loading={isCapturing}
              onClick={handleCapture}
              fullWidth
            >
              {isCapturing ? 'Capturing...' : 'Capture Screenshot'}
            </Button>

            {screenshot && (
              <Button
                variant="ghost"
                leftIcon={<RefreshCw className="w-4 h-4" />}
                onClick={() => setScreenshot(null)}
                fullWidth
              >
                Clear Screenshot
              </Button>
            )}
          </div>
        </TabPanel>

        {/* Settings Tab */}
        <TabPanel tabId="settings" activeTab={activeTab}>
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-neutral-900">
              Plugin Settings
            </h3>

            <div className="flex flex-col gap-3 p-3 bg-neutral-50 rounded-lg">
              <Toggle
                label="Auto-save patterns"
                checked={autoSave}
                onChange={setAutoSave}
              />

              <Toggle
                label="Enable notifications"
                defaultChecked={true}
              />

              <Toggle
                label="Dark mode (Coming Soon)"
                disabled
              />
            </div>

            <div className="flex flex-col gap-3 p-3 bg-neutral-50 rounded-lg">
              <h4 className="text-xs font-medium text-neutral-500 uppercase tracking-wide">
                Preferences
              </h4>

              <Checkbox
                label="Send anonymous usage data"
                helperText="Help us improve the plugin"
                defaultChecked={true}
              />

              <Checkbox
                label="I agree to the terms of service"
                checked={agreeTerms}
                onChange={setAgreeTerms}
              />
            </div>

            <div className="pt-2">
              <Button 
                variant="danger" 
                size="sm"
                onClick={() => sendToPlugin({ type: 'CLEAR_CACHE' })}
              >
                Clear Local Cache
              </Button>
            </div>
          </div>
        </TabPanel>
      </div>

      {/* Modal Demo */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Pattern Preview"
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={() => {
              setShowModal(false);
              handleInsertFrame();
            }}>
              Insert Pattern
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-3">
          <div className="p-3 bg-neutral-50 rounded-lg">
            <p className="text-xs text-neutral-500">Name</p>
            <p className="text-sm font-medium">{patternName || '(No name)'}</p>
          </div>
          
          <div className="p-3 bg-neutral-50 rounded-lg">
            <p className="text-xs text-neutral-500">Cloud</p>
            <p className="text-sm font-medium">
              {cloudOptions.find(o => o.value === selectedCloud)?.label || '(Not selected)'}
            </p>
          </div>

          <div className="p-3 bg-neutral-50 rounded-lg">
            <p className="text-xs text-neutral-500">Description</p>
            <p className="text-sm">{description || '(No description)'}</p>
          </div>

          <div className="p-3 bg-neutral-50 rounded-lg">
            <p className="text-xs text-neutral-500 mb-2">Tags</p>
            <BadgeGroup gap="sm">
              {tags.map((tag) => (
                <Badge key={tag} variant="primary" size="sm">{tag}</Badge>
              ))}
            </BadgeGroup>
          </div>
        </div>
      </Modal>
    </div>
  );
}

