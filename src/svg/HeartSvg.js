import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { theme } from '../constants';

/**
 * A simple, clean heart icon.
 * @param {{ 
 *  size?: number,
 *  strokeColor?: string,
 *  fillColor?: string 
 * }} props
 */
const HeartSvg = ({
    size = 24,
    strokeColor = theme.COLORS.lightGray, // Default stroke color
    fillColor = "none" // Default to an outline heart
}) => (
    <Svg
        width={size}
        height={size}
        viewBox="0 0 24 24" // Using a standard 24x24 viewBox for consistency
    >
        <Path
            // This is a standard, simplified path for a heart shape
            d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"

            // Apply the props directly to the Path
            stroke={strokeColor}
            fill={fillColor}
            strokeWidth={1.5} // A good default thickness for icons
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

export default HeartSvg;