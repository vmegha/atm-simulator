import type { CardType } from "../types/atm";

/**
 * Maps each CardType to its corresponding sprite index.
 * 
 * This is useful for rendering the correct card logo from a sprite sheet
 * or image atlas based on the card type of the user.
 * 
 * Key: CardType (VISA, MASTERCARD, etc.)
 * Value: Number representing the position/index in the sprite sheet
 */
export const cardTypeSpriteLogoMap: Record<CardType, number> = {
    "STAR": 0,
    "PULSE": 1,
    "MAESTRO": 2,
    "MASTERCARD": 3,
    "PLUS": 4,
    "VISA": 5,
}
