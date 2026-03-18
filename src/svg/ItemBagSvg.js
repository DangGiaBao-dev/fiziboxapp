import * as React from "react";
import Svg, { Path, Circle } from "react-native-svg";
import { theme } from '../constants';

const AddToCartCircleSvg = ({
    size = 24,
    circleColor = theme.COLORS.white,
    plusColor = theme.COLORS.black,
    borderColor = theme.COLORS.lightGray // Default border color to match the heart
}) => (
    <Svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
    >
        {/* The outer circle now has a stroke (border) */}
        <Circle
            cx="12"
            cy="12"
            r="11.25" // Slightly smaller radius to keep the stroke inside the viewBox
            fill={circleColor}
            stroke={borderColor} // Apply the border color
            strokeWidth="1.5"   // Match the heart's stroke width for consistency
        />

        {/* The plus sign path */}
        <Path
            d="M12 8V16M8 12H16"
            stroke={plusColor}
            strokeWidth="1.5" // Match the circle's stroke width
            strokeLinecap="round"
        />
    </Svg>
);

export default AddToCartCircleSvg;