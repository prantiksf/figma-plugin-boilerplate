import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { RadioGroup } from './Radio';

const meta: Meta<typeof RadioGroup> = {
  title: 'Components/RadioGroup',
  component: RadioGroup,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    direction: {
      control: 'select',
      options: ['horizontal', 'vertical'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof RadioGroup>;

const typeOptions = [
  { value: 'cover', label: 'Cover Page' },
  { value: 'component', label: 'Component' },
  { value: 'slide', label: 'Slide' },
];

const priorityOptions = [
  { value: 'low', label: 'Low', description: 'Non-urgent items' },
  { value: 'medium', label: 'Medium', description: 'Standard priority' },
  { value: 'high', label: 'High', description: 'Time-sensitive items' },
];

const InteractiveRadio = ({ direction, size, label, options }: any) => {
  const [value, setValue] = useState(options[0].value);
  return (
    <RadioGroup
      name="demo"
      options={options}
      value={value}
      onChange={setValue}
      direction={direction}
      size={size}
      label={label}
    />
  );
};

export const Default: Story = {
  render: () => <InteractiveRadio options={typeOptions} label="Select Type" />,
};

export const Horizontal: Story = {
  render: () => (
    <InteractiveRadio
      options={typeOptions}
      direction="horizontal"
      label="Select Type"
    />
  ),
};

export const Vertical: Story = {
  render: () => (
    <InteractiveRadio
      options={typeOptions}
      direction="vertical"
      label="Select Type"
    />
  ),
};

export const Small: Story = {
  render: () => (
    <InteractiveRadio
      options={typeOptions}
      size="small"
      label="Select Type"
    />
  ),
};

export const WithDescriptions: Story = {
  render: () => (
    <InteractiveRadio
      options={priorityOptions}
      direction="vertical"
      label="Priority Level"
    />
  ),
};

export const Disabled: Story = {
  render: () => (
    <RadioGroup
      name="disabled"
      options={typeOptions}
      value="cover"
      onChange={() => {}}
      label="Select Type"
      disabled
    />
  ),
};

