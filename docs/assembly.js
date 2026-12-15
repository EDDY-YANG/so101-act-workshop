// The pins refer to the follower photo, except for the separate handle and cable views.
// All coordinates are percentages of the original image. Never use them as robot coordinates.
const assemblyStages = [
  {id:'base',short:'Base',title:'Seat the base motor',part:'J1 · Shoulder pan',pin:[35,57],
    see:'The black case lies flat just above the foot. The rotating output sits under the upright bracket.',
    do:'Seat both horns, the small discs that connect a servo to a link. On the standard kit the upper horn takes an M3 × 6 screw. Fasten the servo body with two M2 × 6 screws above and two below. Fit the retaining holder, then attach the shoulder bracket to the horn as shown in the official guide.',
    check:'Find the two underside screws before clamping the foot. Does the shoulder bracket sit squarely over the output?',
    avoid:'Keep the motor lead clear of the bottom face. A trapped lead can tilt the whole base.',
    photo:'followerbase.jpg',detail:'Find the silver horn on top of the black servo. The perforated foot should lie flat.',
    more:'j1-base-rotation--shoulder-pan'},
  {id:'shoulder',short:'Shoulder',title:'Fit the upper arm',part:'J2 · Shoulder lift',pin:[40.7,36],
    see:'Follow the long link with the LeRobot label back to its pivot on the upright bracket.',
    do:'Fit the shoulder holder. Insert motor 2 from above with the horn faces aligned to the two sides of the link. On the standard build, four M2 × 6 screws hold the case. Secure the upper link on both sides with M3 × 6 fasteners.',
    check:'Look through the side of the bracket. Can you see the pivot centred in the mating link on both sides?',
    avoid:'The leader shoulder uses different gearing from its neighbouring joints. Check the L2 label before tightening.',
    photo:'followerlift.jpg',detail:'Find the lower hinge at the foot of the tall upper arm. Check the casing screws on both sides.',
    more:'j2-shoulder-lift'},
  {id:'elbow',short:'Elbow',title:'Join the forearm at the elbow',part:'J3 · Elbow flex',pin:[8.8,34.5],
    see:'In this folded pose the elbow is the far left joint. Trace the lower link out from the shoulder and the upper link back towards the wrist.',
    do:'Seat motor 3 at the end of the upper arm. Secure the case, then attach the forearm to both horns. Leave room for the cable to bend as the elbow folds.',
    check:'Identify the upper arm and forearm separately. The joint should hinge where the two links meet.',
    avoid:'A cable pulled straight across the hinge can tighten during folding. Follow the moulded clips along the link.',
    photo:'followerelbow.jpg',detail:'The two long links meet at the upper left corner. Follow the forearm to the free end where the wrist will attach.',
    more:'j3-elbow-flex'},
  {id:'flex',short:'Wrist flex',title:'Install the bending wrist',part:'J4 · Wrist flex',pin:[45,19.5],
    see:'The wrist bends at the side pivot at the top of this folded arm. Follow the short angled link from the pivot towards the jaws.',
    do:'Slide holder 4 over the forearm end, then seat the servo in the holder. Check both horns before closing the holder, then tighten the four casing screws in the positions shown for your kit.',
    check:'Point along the pivot axis. Bending here changes the direction in which the gripper points.',
    avoid:'Check the connector before closing the holder. A plug hidden behind a link is hard to reach later.',
    photo:'followerwrist.jpg',detail:'At the far right, the wrist bracket extends beyond the forearm. Check the side hinge and connector.',
    more:'j4-wrist-flex'},
  {id:'roll',short:'Wrist roll',title:'Align the rotating wrist',part:'J5 · Wrist roll',pin:[60.5,31.5],
    see:'Look just behind the gripper. The thin silver seam marks the rotating interface between the wrist and the end tool.',
    do:'Fit motor 5 into the wrist holder. This joint uses a single horn on the standard kit. Seat the two front casing screws and connect the wrist assembly to the previous joint.',
    check:'Compare the axes. Joint 4 bends the wrist. Joint 5 turns the gripper about its own length.',
    avoid:'Leave a free loop for the gripper cable at this interface. Keep it out of the rotating seam.',
    photo:'followerroll.jpg',detail:'Look behind the jaws. The servo sits lengthwise along the tool, with a short cable loop above it.',
    more:'j5-wrist-roll'},
  {id:'gripper',short:'Gripper',title:'Attach the follower gripper',part:'J6 · Follower',pin:[71.5,27.5],
    see:'The white moving jaw meets the dark fixed jaw. The circular fastener near the white jaw is its pivot.',
    do:'Mount the gripper body on the wrist horn. Seat motor 6 and fasten the case from both sides. Fit the horns and secure the moving jaw as shown in the kit guide.',
    check:'Look along both fingertips from the front. Check the jaw pivot, finger alignment and cable clearance with your tutor.',
    avoid:'Identify the fixed finger before fitting the moving one. Keep hands out of the jaws whenever the arm is powered.',
    photo:'followergripper.jpg',detail:'Compare the gap between the jaws. The three-wire lead passes over the gripper body.',
    more:'j6-follower-gripper--leader-handle-and-trigger'},
  {id:'trigger',short:'Trigger',title:'Fit the leader handle',part:'J6 · Leader',pin:[22.9,34.6],leader:true,
    see:'Find the loop-shaped trigger above the handle. It provides the operator’s opening command for the follower gripper.',
    do:'Fit the handle bracket on the leader wrist. Attach the handle, mount the trigger servo, secure the horn and attach the trigger. Use the fasteners for the leader variant.',
    check:'Identify the trigger pivot and the hand grip. Trace the trigger cable back to the wrist.',
    avoid:'Colour varies across kits. A handle and trigger identify the leader. Finger jaws identify the follower.',
    photo:'leadergripper.jpg',detail:'The broad grip hangs below the trigger. Look for the servo directly above the grip.',
    more:'j6-follower-gripper--leader-handle-and-trigger'},
  {id:'wiring',short:'Cables',title:'Trace the motor bus',part:'Final check · Both arms',pin:[63,20],leader:true,
    see:'Follow the three-wire cable through the guides on the long link. Notice the loop where two moving links meet.',
    do:'With power isolated, trace each chain from its own controller to joint 1 and onward to joint 6. Check connector direction against the board markings. Inspect the clamps and leave slack across moving joints.',
    check:'Can a partner follow each lead end to end? Ask the tutor to check polarity, power ratings, clearance and the stop procedure before power is applied.',
    avoid:'Use the board labels and supplier diagram to verify pin order. Wire colours alone are not sufficient.',
    photo:'leader_rest.webp',detail:'Three leads follow the outer edge of the links. Locate each retaining clip before checking the bends.',
    more:'4-mechanical-assembly'}
];
const armPhotos = [
 ['SO101_Leader.webp','Leader · handle and trigger','Follow the cable loop above the handle. This arm reads the operator’s motion.'],
 ['SO101_Follower.webp','Follower · two jaws','One finger pivots against the other to hold the object. Identify the arm by its end tool.']
];
const mountPhotos = [
 ['overhead_cam_step1a.jpg','1 · Lens side','Check which face of the support should point at the table.'],
 ['overhead_cam_step1b.jpg','2 · Board side','Locate the four corner fixings. Keep the lead free of the mounting face.'],
 ['overhead_cam_step2.jpg','3 · Upper joint','Find the marked fasteners on the upright. Support the camera head while fitting the joint.'],
 ['overhead_cam_step3.jpg','4 · Lower joint','Secure the lower support. Verify the view again before recording.']
];
const posePhotos = [
 ['follower_middle.webp','Follower · reference example','Compare the shoulder and elbow with the leader. Support the arm as the tutor demonstrates.'],
 ['leader_middle.webp','Leader · reference example','Notice how the trigger replaces the jaws. Follow the pose shown by the installed calibration tool.']
];
const wiringPhotos = [
 ['follower_rest.webp','Side view · follower','Check the routes along both links and the clamp below the base.'],
 ['leader_rest.webp','Side view · leader','Find the slack near the elbow. Leave the printed clips clear of screw heads.'],
 ['follower_rotated.webp','Upright view · follower','Trace the lead under the forearm. A clear route must also work as the joint bends.'],
 ['leader_rotated.webp','Upright view · leader','Compare the handle cable path from this side. The photo is an inspection reference.']
];
