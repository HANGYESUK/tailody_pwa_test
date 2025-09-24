import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { RadioGroup, RadioGroupItem } from "../../common";
import { User, UserCheck, Heart, Star, Image, Camera } from "lucide-react";

const meta: Meta<typeof RadioGroup> = {
  title: "Components/RadioGroup",
  component: RadioGroup,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["default", "cards", "buttons", "images"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <RadioGroup defaultValue="option1">
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option1" id="r1" />
        <label htmlFor="r1">Option 1</label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option2" id="r2" />
        <label htmlFor="r2">Option 2</label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option3" id="r3" />
        <label htmlFor="r3">Option 3</label>
      </div>
    </RadioGroup>
  ),
};

export const WithDefaultValue: Story = {
  render: () => (
    <RadioGroup defaultValue="option2">
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option1" id="default1" />
        <label htmlFor="default1">First Option</label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option2" id="default2" />
        <label htmlFor="default2">Second Option (Default)</label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option3" id="default3" />
        <label htmlFor="default3">Third Option</label>
      </div>
    </RadioGroup>
  ),
};

export const Disabled: Story = {
  render: () => (
    <RadioGroup disabled defaultValue="option1">
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option1" id="disabled1" />
        <label htmlFor="disabled1">Disabled Option 1</label>
      </div>
      <div className="flex items-center space-x-2">
        <RadioGroupItem value="option2" id="disabled2" />
        <label htmlFor="disabled2">Disabled Option 2</label>
      </div>
    </RadioGroup>
  ),
};

export const CardVariant: Story = {
  render: () => (
    <div className="w-96">
      <RadioGroup variant="cards" defaultValue="premium">
        <RadioGroupItem
          variant="card"
          value="basic"
          icon={<User className="w-6 h-6" />}
          label="Basic Plan"
          description="Perfect for individuals"
        />
        <RadioGroupItem
          variant="card"
          value="premium"
          icon={<UserCheck className="w-6 h-6" />}
          label="Premium Plan"
          description="Great for teams"
        />
        <RadioGroupItem
          variant="card"
          value="enterprise"
          icon={<Star className="w-6 h-6" />}
          label="Enterprise Plan"
          description="For large organizations"
        />
      </RadioGroup>
    </div>
  ),
};

export const ButtonVariant: Story = {
  render: () => (
    <RadioGroup variant="buttons" defaultValue="medium">
      <RadioGroupItem variant="button" value="small" label="Small" />
      <RadioGroupItem variant="button" value="medium" label="Medium" />
      <RadioGroupItem variant="button" value="large" label="Large" />
      <RadioGroupItem
        variant="button"
        value="extra-large"
        label="Extra Large"
      />
    </RadioGroup>
  ),
};

export const ImageVariant: Story = {
  render: () => (
    <div className="w-96">
      <RadioGroup variant="images" defaultValue="female">
        <RadioGroupItem
          variant="image"
          value="female"
          image="https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face"
          label="여자"
        />
        <RadioGroupItem
          variant="image"
          value="male"
          image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
          label="남자"
        />
        <RadioGroupItem
          variant="image"
          value="other"
          icon={<User className="w-8 h-8" />}
          label="기타"
        />
      </RadioGroup>
    </div>
  ),
};

export const IconOnlyCards: Story = {
  render: () => (
    <div className="w-80">
      <RadioGroup variant="cards" defaultValue="heart">
        <RadioGroupItem
          variant="card"
          value="heart"
          icon={<Heart className="w-8 h-8" />}
          label="Heart"
        />
        <RadioGroupItem
          variant="card"
          value="star"
          icon={<Star className="w-8 h-8" />}
          label="Star"
        />
        <RadioGroupItem
          variant="card"
          value="image"
          icon={<Image className="w-8 h-8" />}
          label="Image"
        />
        <RadioGroupItem
          variant="card"
          value="camera"
          icon={<Camera className="w-8 h-8" />}
          label="Camera"
        />
      </RadioGroup>
    </div>
  ),
};

export const ImageGallery: Story = {
  render: () => (
    <div className="w-full max-w-2xl">
      <RadioGroup variant="images" defaultValue="nature1">
        <RadioGroupItem
          variant="image"
          value="nature1"
          image="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop"
          label="Mountain Lake"
        />
        <RadioGroupItem
          variant="image"
          value="nature2"
          image="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=200&h=200&fit=crop"
          label="Forest Path"
        />
        <RadioGroupItem
          variant="image"
          value="nature3"
          image="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=200&h=200&fit=crop"
          label="Ocean View"
        />
        <RadioGroupItem
          variant="image"
          value="nature4"
          image="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop"
          label="Desert Sunset"
        />
        <RadioGroupItem
          variant="image"
          value="nature5"
          image="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=200&h=200&fit=crop"
          label="Snowy Peak"
        />
        <RadioGroupItem
          variant="image"
          value="nature6"
          image="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=200&h=200&fit=crop"
          label="Tropical Beach"
        />
      </RadioGroup>
    </div>
  ),
};

export const GenderSelection: Story = {
  render: () => (
    <div className="w-80">
      <h3 className="text-lg font-semibold mb-4">성별을 선택해주세요</h3>
      <RadioGroup variant="cards" defaultValue="female">
        <RadioGroupItem
          variant="card"
          value="female"
          icon={<User className="w-6 h-6 text-pink-500" />}
          label="여자"
          description="여성으로 선택"
        />
        <RadioGroupItem
          variant="card"
          value="male"
          icon={<User className="w-6 h-6 text-blue-500" />}
          label="남자"
          description="남성으로 선택"
        />
        <RadioGroupItem
          variant="card"
          value="other"
          icon={<User className="w-6 h-6 text-gray-500" />}
          label="기타"
          description="다른 성별"
        />
      </RadioGroup>
    </div>
  ),
};

export const CustomContent: Story = {
  render: () => (
    <div className="w-96">
      <RadioGroup variant="cards" defaultValue="pro">
        <RadioGroupItem variant="card" value="free">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">Free</div>
            <div className="text-sm text-muted-foreground">$0/month</div>
            <div className="mt-2 text-xs">
              <div>✓ Basic features</div>
              <div>✓ 1 user</div>
            </div>
          </div>
        </RadioGroupItem>
        <RadioGroupItem variant="card" value="pro">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">Pro</div>
            <div className="text-sm text-muted-foreground">$19/month</div>
            <div className="mt-2 text-xs">
              <div>✓ All features</div>
              <div>✓ 5 users</div>
              <div>✓ Priority support</div>
            </div>
          </div>
        </RadioGroupItem>
      </RadioGroup>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-semibold mb-4">Default</h3>
        <RadioGroup defaultValue="option1">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option1" id="all1" />
            <label htmlFor="all1">Option 1</label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="option2" id="all2" />
            <label htmlFor="all2">Option 2</label>
          </div>
        </RadioGroup>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Button Variant</h3>
        <RadioGroup variant="buttons" defaultValue="small">
          <RadioGroupItem variant="button" value="small" label="Small" />
          <RadioGroupItem variant="button" value="medium" label="Medium" />
          <RadioGroupItem variant="button" value="large" label="Large" />
        </RadioGroup>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Card Variant</h3>
        <div className="w-80">
          <RadioGroup variant="cards" defaultValue="basic">
            <RadioGroupItem
              variant="card"
              value="basic"
              icon={<User className="w-6 h-6" />}
              label="Basic"
              description="Basic features"
            />
            <RadioGroupItem
              variant="card"
              value="premium"
              icon={<Star className="w-6 h-6" />}
              label="Premium"
              description="Premium features"
            />
          </RadioGroup>
        </div>
      </div>
    </div>
  ),
};
