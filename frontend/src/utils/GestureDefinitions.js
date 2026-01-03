import {
  Finger,
  FingerCurl,
  FingerDirection,
  GestureDescription,
} from "fingerpose";

// --- 1. Hello (Open Palm / Wave) ---
// All fingers up
export const HelloGesture = new GestureDescription("Hello");
[Finger.Thumb, Finger.Index, Finger.Middle, Finger.Ring, Finger.Pinky].forEach(
  (finger) => {
    HelloGesture.addCurl(finger, FingerCurl.NoCurl, 1.0);
    HelloGesture.addDirection(finger, FingerDirection.VerticalUp, 1.0);
    HelloGesture.addDirection(finger, FingerDirection.DiagonalUpRight, 0.9);
    HelloGesture.addDirection(finger, FingerDirection.DiagonalUpLeft, 0.9);
  }
);

// --- 2. Thank You (Peace Sign / Victory) ---
// Index and Middle up, others curled
export const ThankYouGesture = new GestureDescription("Thank You");
ThankYouGesture.addCurl(Finger.Thumb, FingerCurl.HalfCurl, 0.5);
ThankYouGesture.addCurl(Finger.Thumb, FingerCurl.NoCurl, 0.5); // Thumb can be loose
ThankYouGesture.addCurl(Finger.Index, FingerCurl.NoCurl, 1.0);
ThankYouGesture.addDirection(Finger.Index, FingerDirection.VerticalUp, 1.0);
ThankYouGesture.addCurl(Finger.Middle, FingerCurl.NoCurl, 1.0);
ThankYouGesture.addDirection(Finger.Middle, FingerDirection.VerticalUp, 1.0);
// Ring and Pinky curled
ThankYouGesture.addCurl(Finger.Ring, FingerCurl.FullCurl, 1.0);
ThankYouGesture.addCurl(Finger.Ring, FingerCurl.HalfCurl, 0.9);
ThankYouGesture.addCurl(Finger.Pinky, FingerCurl.FullCurl, 1.0);
ThankYouGesture.addCurl(Finger.Pinky, FingerCurl.HalfCurl, 0.9);

// --- 3. I Love You (🤟) ---
// Thumb, Index, Pinky up. Middle, Ring curled.
export const ILoveYouGesture = new GestureDescription("I Love You");
ILoveYouGesture.addCurl(Finger.Thumb, FingerCurl.NoCurl, 1.0);
ILoveYouGesture.addCurl(Finger.Index, FingerCurl.NoCurl, 1.0);
ILoveYouGesture.addCurl(Finger.Pinky, FingerCurl.NoCurl, 1.0);
ILoveYouGesture.addCurl(Finger.Middle, FingerCurl.FullCurl, 1.0);
ILoveYouGesture.addCurl(Finger.Middle, FingerCurl.HalfCurl, 0.9);
ILoveYouGesture.addCurl(Finger.Ring, FingerCurl.FullCurl, 1.0);
ILoveYouGesture.addCurl(Finger.Ring, FingerCurl.HalfCurl, 0.9);

// --- 4. Stop (Closed Fist) ---
// All fingers curled
export const StopGesture = new GestureDescription("Stop");
[Finger.Thumb, Finger.Index, Finger.Middle, Finger.Ring, Finger.Pinky].forEach(
  (finger) => {
    StopGesture.addCurl(finger, FingerCurl.FullCurl, 1.0);
    StopGesture.addCurl(finger, FingerCurl.HalfCurl, 0.9);
  }
);

// --- 5. You are welcome (Praying Hands / Open palms together) ---
// Since we might only detect one hand reliably with simple setups, we can define a "Praying" generic
// where fingers are vertical and straight.
// Ideally, for "You are Welcome" as Namaste, both hands are used.
// If Handpose detects two hands, great. If single hand, it might look like "Hello" or "Stop" depending on angle.
// Let's approximate: Vertical Palm, fingers strictly vertical (not spread like wave).
export const WelcomeGesture = new GestureDescription("You are Welcome");
[Finger.Index, Finger.Middle, Finger.Ring, Finger.Pinky].forEach((finger) => {
  WelcomeGesture.addCurl(finger, FingerCurl.NoCurl, 1.0);
  WelcomeGesture.addDirection(finger, FingerDirection.VerticalUp, 1.0); // Strictly Vertical
});
// Thumb usually tucked in or vertical
WelcomeGesture.addCurl(Finger.Thumb, FingerCurl.NoCurl, 0.8);
WelcomeGesture.addCurl(Finger.Thumb, FingerCurl.HalfCurl, 0.8);

export const Gestures = [
  HelloGesture,
  ThankYouGesture,
  ILoveYouGesture,
  StopGesture,
  WelcomeGesture,
];
