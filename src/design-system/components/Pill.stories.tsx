import type { Meta, StoryObj } from '@storybook/react';
import { Pill, PillGroup } from './Pill';
import { useState } from 'react';
import { Cloud, Star, Zap, Heart } from 'lucide-react';

const meta: Meta<typeof Pill> = {
  title: 'Components/Pill',
  component: Pill,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'brand', 'outline'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Pill>;

export const Default: Story = {
  args: {
    children: 'Default Pill',
    variant: 'default',
    size: 'medium',
  },
};

export const Selected: Story = {
  args: {
    children: 'Selected Pill',
    selected: true,
  },
};

export const WithIcon: Story = {
  args: {
    children: 'With Icon',
    icon: <Cloud className="w-4 h-4" />,
  },
};

export const Removable: Story = {
  args: {
    children: 'Removable',
    removable: true,
    onRemove: () => alert('Removed!'),
  },
};

export const Sizes: Story = {
  render: () => (
    <PillGroup gap="medium">
      <Pill size="small">Small</Pill>
      <Pill size="medium">Medium</Pill>
      <Pill size="large">Large</Pill>
    </PillGroup>
  ),
};

export const Variants: Story = {
  render: () => (
    <PillGroup gap="medium">
      <Pill variant="default">Default</Pill>
      <Pill variant="brand">Brand</Pill>
      <Pill variant="outline">Outline</Pill>
    </PillGroup>
  ),
};

export const SelectedVariants: Story = {
  render: () => (
    <PillGroup gap="medium">
      <Pill variant="default" selected>Default Selected</Pill>
      <Pill variant="brand" selected>Brand Selected</Pill>
      <Pill variant="outline" selected>Outline Selected</Pill>
    </PillGroup>
  ),
};

// Interactive filter example
const FilterExample = () => {
  const [selectedFilters, setSelectedFilters] = useState<string[]>(['sales']);
  
  const filters = [
    { id: 'sales', label: 'Sales Cloud', icon: <Cloud className="w-4 h-4" /> },
    { id: 'service', label: 'Service Cloud', icon: <Star className="w-4 h-4" /> },
    { id: 'marketing', label: 'Marketing', icon: <Zap className="w-4 h-4" /> },
    { id: 'commerce', label: 'Commerce', icon: <Heart className="w-4 h-4" /> },
  ];

  const toggleFilter = (id: string) => {
    setSelectedFilters(prev => 
      prev.includes(id) 
        ? prev.filter(f => f !== id)
        : [...prev, id]
    );
  };

  return (
    <PillGroup gap="small">
      {filters.map(filter => (
        <Pill
          key={filter.id}
          icon={filter.icon}
          selected={selectedFilters.includes(filter.id)}
          onClick={() => toggleFilter(filter.id)}
        >
          {filter.label}
        </Pill>
      ))}
    </PillGroup>
  );
};

export const InteractiveFilters: Story = {
  render: () => <FilterExample />,
};

export const CloudFilters: Story = {
  render: () => {
    const CloudFilterDemo = () => {
      const [selected, setSelected] = useState('sales');
      
      const clouds = [
        { id: 'sales', name: 'Sales', color: '#00A1E0' },
        { id: 'service', name: 'Service', color: '#7F8DE1' },
        { id: 'marketing', name: 'Marketing', color: '#F49756' },
        { id: 'commerce', name: 'Commerce', color: '#43B02A' },
      ];

      return (
        <PillGroup>
          {clouds.map(cloud => (
            <Pill
              key={cloud.id}
              selected={selected === cloud.id}
              onClick={() => setSelected(cloud.id)}
              icon={
                <span 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: cloud.color }}
                />
              }
            >
              {cloud.name}
            </Pill>
          ))}
        </PillGroup>
      );
    };
    
    return <CloudFilterDemo />;
  },
};

