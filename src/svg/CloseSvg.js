import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { theme } from '../constants';

/**
 * A simple, reusable "X" icon for closing modals or dismissing views.
 * @param {{
 *  size?: number,
 *  color?: string,
 *  strokeWidth?: number
 * }} props
 */
const CloseSvg = ({
    size = 24,
    color = theme.COLORS.white,
    strokeWidth = 2
}) => (
    <Svg
        width={size}
        height={size}
        viewBox="0 0 24 24" // A standard viewBox makes sizing predictable
        fill="none"
    >
        <Path
            // This path draws two diagonal lines to form an "X"
            d="M18 6L6 18M6 6l12 12"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

export default CloseSvg;