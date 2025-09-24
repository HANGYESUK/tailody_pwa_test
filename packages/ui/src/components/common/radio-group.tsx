"use client";

import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { Circle } from "lucide-react";
import { cn } from "../../lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const radioGroupVariants = cva("grid gap-2", {
  variants: {
    variant: {
      default: "",
      cards: "grid-cols-2 gap-4",
      buttons: "flex flex-wrap gap-2",
      images: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const radioGroupItemVariants = cva(
  "relative focus:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-default disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "aspect-square h-4 w-4 rounded-full border border-primary text-primary shadow",
        card: "rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground data-[state=checked]:border-primary data-[state=checked]:bg-primary/5",
        button:
          "rounded-md border border-input bg-background px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=checked]:border-primary",
        image:
          "group rounded-lg border-2 border-muted bg-popover p-3 hover:border-primary/50 data-[state=checked]:border-primary data-[state=checked]:bg-primary/5 transition-colors",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

interface RadioGroupProps
  extends React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>,
    VariantProps<typeof radioGroupVariants> {}

interface RadioGroupItemProps
  extends React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>,
    VariantProps<typeof radioGroupItemVariants> {
  icon?: React.ReactNode;
  image?: string;
  label?: string;
  description?: string;
}

const RadioGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  RadioGroupProps
>(({ className, variant, ...props }, ref) => {
  return (
    <RadioGroupPrimitive.Root
      className={cn(radioGroupVariants({ variant }), className)}
      {...props}
      ref={ref}
    />
  );
});
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName;

const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  RadioGroupItemProps
>(
  (
    { className, variant, icon, image, label, description, children, ...props },
    ref,
  ) => {
    const isDefault = variant === "default" || !variant;

    return (
      <RadioGroupPrimitive.Item
        ref={ref}
        className={cn(radioGroupItemVariants({ variant }), className)}
        {...props}
      >
        {isDefault ? (
          <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
            <Circle className="h-3.5 w-3.5 fill-primary" />
          </RadioGroupPrimitive.Indicator>
        ) : (
          <>
            {/* Custom content for non-default variants */}
            <div className="flex flex-col items-center gap-2">
              {/* Image display */}
              {image && (
                <div className="relative w-full aspect-square overflow-hidden rounded-md">
                  <img
                    src={image}
                    alt={label || ""}
                    className="w-full h-full object-cover group-data-[state=checked]:ring-2 group-data-[state=checked]:ring-primary group-data-[state=checked]:ring-offset-2 transition-all"
                  />
                </div>
              )}

              {/* Icon display */}
              {icon && !image && (
                <div className="text-2xl group-data-[state=checked]:text-primary transition-colors">
                  {icon}
                </div>
              )}

              {/* Text content */}
              {(label || description) && (
                <div className="text-center space-y-1">
                  {label && (
                    <div className="font-medium text-sm group-data-[state=checked]:text-primary transition-colors">
                      {label}
                    </div>
                  )}
                  {description && (
                    <div className="text-xs text-muted-foreground">
                      {description}
                    </div>
                  )}
                </div>
              )}

              {/* Custom children */}
              {children}
            </div>

            {/* Hidden default indicator for screen readers */}
            <RadioGroupPrimitive.Indicator className="sr-only">
              <Circle className="h-3.5 w-3.5 fill-primary" />
            </RadioGroupPrimitive.Indicator>

            {/* Visual checked state indicator for non-default variants */}
            <RadioGroupPrimitive.Indicator asChild>
              <div className="absolute top-2 right-2 h-4 w-4 rounded-full bg-primary flex items-center justify-center">
                <Circle className="h-2 w-2 fill-primary-foreground" />
              </div>
            </RadioGroupPrimitive.Indicator>
          </>
        )}
      </RadioGroupPrimitive.Item>
    );
  },
);
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName;

export {
  RadioGroup,
  RadioGroupItem,
  radioGroupVariants,
  radioGroupItemVariants,
};
