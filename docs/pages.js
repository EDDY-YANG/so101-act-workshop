const lecturePages = [
 {
  "title": "Introduction to Robotics and Automation: Robot Learning",
  "guide": "",
  "text": "Introduction to\nRobotics and Automation:\nRobot Learning\nA hands-on workshop for first-year engineering students\nYang Taige\nThe University of Hong Kong\nBEng in Mechanical Engineering\nExpected graduation in June 2027"
 },
 {
  "title": "Watch the gripper",
  "guide": "",
  "text": "Look at the red cube. What should the gripper see before it closes? When should it open?"
 },
 {
  "title": "Workshop Overview",
  "guide": "",
  "text": "Workshop Overview\nTwo 3-hour workshops for first-year engineering students\nWorkshop 1\nFundamentals of Robot Learning\nWorkshop 2\nEngineering Challenges\n01\nWhat is a robot?\n02\nControlling a robotic arm\n03\nThe robot learning workflow\n04\nCollecting demonstration data\n05\nTraining your first policy\nChallenge 1\nDeploy and test your\npick-and-place policy\nChallenge 2\nTrain and deploy a policy\nfor a new task"
 },
 {
  "title": "Workshop Resources",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#kit",
  "text": "Workshop Resources\nEach team gets a black leader arm, a white follower arm and the parts to build a test station\nFront RGB camera\nRecord the cube and\nthe gripper together.\nUbuntu SDK\nRun the lab tools from\nyour USB drive.\nRTX 4090 access\nTrain ACT on your team’s\n50 demonstrations.",
  "layers": [
   [
    "index.html#kit",
    [
     3.4375,
     24.72222,
     93.125,
     45.15152
    ]
   ]
  ]
 },
 {
  "title": "What Is a Robot?",
  "guide": "",
  "text": "What Is a Robot?\nA robot is a programmable machine that senses its environment and performs physical tasks.\nThree core components\nSensors\nAn RGB camera sees the scene. Encoders\nmeasure joint positions.\nController\nThe computer decides how to move. The\nboard sends commands to the servos.\nActuators\nSTS3215 servos move the joints and gripper.\nHands-on activity\nAssemble both arms with your team and identify each component."
 },
 {
  "title": "How Do We Control a Robot?",
  "guide": "",
  "text": "How Do We Control a Robot?\nTeleoperation\nYou move the leader arm.\nThe follower mirrors you.\nProgrammed automation\nThe arm follows a fixed\nsequence of commands.\nLearning-based control\nA model uses observations\nto predict the next action.\nHands-on activity\nRun the SDK scripts for zero calibration, teleoperation and programmed motion.",
  "layers": [
   [
    "leader.gif",
    [
     7.5,
     21.58005,
     22.5,
     22.58065
    ]
   ],
   [
    "automation.gif",
    [
     41.20901,
     20.64815,
     17.58196,
     24.44444
    ]
   ],
   [
    "learning.gif",
    [
     72.45901,
     20.64815,
     17.58196,
     24.44444
    ]
   ]
  ]
 },
 {
  "title": "Can Robots Learn from Humans?",
  "guide": "",
  "text": "Can Robots Learn from Humans?\nImitation learning\nA robot learns how to perform a task from human demonstrations.\nThe robot learning workflow\nDemonstrate\nthe task\nCollect data\nTrain a policy\nDeploy the\npolicy\nEvaluate\nand improve\nWhat is a policy?\nA policy uses observations to predict actions.\nACT\nThis transformer uses RGB images and joint positions\nto predict a sequence of joint targets. The original\nACT model had about 80 million parameters."
 },
 {
  "title": "Collecting Human Demonstration Data",
  "guide": "",
  "text": "Collecting Human Demonstration Data\nDataset files\nWrist camera (RGB)\nEpisode 0, 533 frames at 30 fps\nFrame 180\nFrame 270\nFrame 360\nHands-on activity\nRecord your first demonstration and compare the frames with the actions in"
 },
 {
  "title": "Training Your First Policy",
  "guide": "",
  "text": "Training Your First Policy\nHow does a robot learn?\n01   Observe\nRead camera images\nand joint positions.\n02   Predict\nPredict a short sequence\nof movements.\n03   Compare\nCompare the prediction\nwith the human action.\n04   Improve\nUpdate the model to\nreduce the error.\nACT\nAction Chunking with Transformers\nPredicts several joint targets at once.\nGPU\nGraphics Processing Unit\nSpeeds up model training."
 },
 {
  "title": "Engineering Challenge 1",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#station",
  "text": "Engineering Challenge 1\nDeploy and test your pick-and-place policy\nYour goal\nCan your robot put the cube in the bucket\nfrom each starting position?\nTest rules\nThe tutor uses the same 20 starting positions\nfor every team. The bucket stays fixed.\nYour tasks\nRun your policy once at each position.\nSuccess rate = (successes ÷ 20) × 100%\nReview failures and suggest one change.\nHow would you plan 50 demonstrations? How might that affect your success rate?\nSimulated centre pick\nExplore the 3D station",
  "layers": [
   [
    "film",
    [
     50.15625,
     24.44444,
     46.25,
     46.25
    ]
   ],
   [
    "index.html#station",
    [
     78.04688,
     73.47222,
     18.67188,
     4.72222
    ]
   ]
  ]
 },
 {
  "title": "Engineering Challenge 2",
  "guide": "",
  "text": "Engineering Challenge 2\nTeach your robot a new skill\nChoose your own task\nPush a block\nMove a block into a target area.\nStack blocks\nPlace one block on top of another.\nOrganise a desk\nSort stationery into containers.\nYour engineering process\nDefine the task and choose what to vary. Collect demonstrations,\ntrain a policy, then deploy, evaluate and improve it."
 },
 {
  "title": "Let’s open the kit",
  "guide": "",
  "text": "Let’s open the kit\nFind the handle and the gripper\nWhich arm do you move? Which one picks up the cube?\nGitHub repository\nEDDY-YANG/so101-act-workshop\nStudent lab guide\nOpen Chapter 1 and compare the two arms.",
  "layers": [
   [
    "https://github.com/EDDY-YANG/so101-act-workshop",
    [
     5.36458,
     46.66667,
     54.16667,
     6.2037
    ]
   ],
   [
    "https://github.com/EDDY-YANG/so101-act-workshop",
    [
     5.41667,
     53.51852,
     55.20833,
     4.90741
    ]
   ],
   [
    "index.html#home",
    [
     5.36458,
     67.12963,
     57.96875,
     6.2037
    ]
   ],
   [
    "index.html#home",
    [
     5.41667,
     73.98148,
     57.5,
     4.90741
    ]
   ]
  ]
 },
 {
  "title": "Which arm has the trigger?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/1",
  "text": "01    Build the arms\nMeet the kit\nWhich arm has the trigger?\nFollower\nThe jaws pick up and release the cube.\nLeader\nThe handle and trigger take your input.\nIdentify the two ends in your kit. The colour of the printed parts can vary."
 },
 {
  "title": "Sort the parts before assembly",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/1",
  "text": "01    Build the arms\nMeet the kit\nSort the parts before assembly\nMake two sets\nPut the handle and trigger with the leader. Put the fixed\nand moving jaws with the follower.\nCheck the hardware\nFind the STS3215 servos, printed links, controller boards\nand camera. Keep each motor label visible.\nSort the fasteners\nSeparate casing screws from the screws that attach links\nto the rotating discs.\nLeave the power disconnected. Check the actual kit revision with your tutor."
 },
 {
  "title": "How does a joint move?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/1",
  "text": "01    Build the arms\nMeet the kit\nHow does a joint move?\nFollow one decision from the image of a cube to a moving finger.\nSense\nCamera image and joint\nreadings\nDecide\nChoose a target.\nSend\nRelay the target.\nMove\nA servo turns the joint.\nWhat tells you where the fingers actually stopped?"
 },
 {
  "title": "One USB drive, two computers",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#storage",
  "text": "01    Build the arms\nFile locations\nOne USB drive, two computers\nYour team carries the same project folder from the bench to the GPU and back.\nStudent PC\nRecord to USB.\nTransfer\nCarry 50 takes.\nRTX 4090\nTrain on the SSD.\nReturn\nCheck the model.\nOriginal bench\nReopen the policy.\nWhich files travel with you? Which files stay on the training computer?"
 },
 {
  "title": "Download the Ubuntu SDK",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/2",
  "text": "01    Build the arms\nUbuntu and USB\nDownload the Ubuntu SDK\nUse the release archive\nOpen the course download for Ubuntu 22.04 on an x86-64\ncomputer. The source ZIP lacks the bundled runtime.\nExtract it on the USB drive\nUse a writable drive with enough free space. The guide\nrecommends 32 GB or more, formatted as exFAT or ext4.\nOpen SO101_ACT_Workshop\nFind Start_Ubuntu.sh beside Runtime.tar.gz.\nDownload Ubuntu SDK\nKeep Runtime.tar.gz intact. The launcher unpacks it on each computer."
 },
 {
  "title": "What belongs on the USB?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#storage",
  "text": "01    Build the arms\nFile locations\nWhat belongs on the USB?\nTeam 03 is an example. Your group number determines your folders.\nSO101_ACT_Workshop/\nStart_Ubuntu.sh\nStart_4090.sh\nDeploy.sh\nRuntime.tar.gz\nState/    Station/\nData/     Models/\nState and Station\nThe first stores your group and drive identity. The\nsecond holds the device paths and calibration.\nData and Models\nYour team keeps the raw recordings, selection and\nreturned model on the USB.\nKeep these files private. Use the repository for code and instructions."
 },
 {
  "title": "Start the student environment",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/2",
  "text": "01    Build the arms\nUbuntu and USB\nStart the student environment\nUbuntu PC\nbash Start_Ubuntu.sh\nOpen a terminal\nIn the USB folder, right-click an empty area and\nchoose Open in Terminal. Run the line above.\nFirst use\nThe launcher checks the runtime archive,\nunpacks it into your user cache and tests the\ncourse libraries.\nKeep the terminal here. Run one command at a time and wait for it to finish."
 },
 {
  "title": "Read the environment check",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/2",
  "text": "01    Build the arms\nCheck     Ubuntu and USB\nRead the environment check\nThis example comes from the SDK software check in an Ubuntu 22.04 user space.\nSoftware check\nUbuntu 22.04.5 LTS x86_64\nPython 3.12.15\nPyTorch 2.10.0+cpu\nLeRobot 0.7.1\nOpenCV 4.14.0\nPyAV 15.1.0\nRerun 0.39.0\nWhy does it say CPU?\nThis is the student computer. The RTX 4090 runs\nthe training job later.\nWhat else should you check?\nFind free space and the desktop session line.\nRerun needs a graphical desktop for its viewer.\nA successful import checks software. You still need to check devices and the camera."
 },
 {
  "title": "Bind the drive to your team",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/2",
  "text": "01    Build the arms\nUbuntu and USB\nBind the drive to your team\nRead the drive details\nCompare the mount path, file system and UUID with the\ndrive you just inserted. The UUID identifies the volume.\nConfirm the drive\nIf it matches, type USE USB. On the first launch enter the\nteam number your tutor assigned, from 1 to 6.\nCheck the team folder\nTeam 3 should see team03. A returning team keeps its\nexisting identity.\nIf the program shows another team or drive, stop and ask the tutor to check it."
 },
 {
  "title": "Match the cables to the two arms",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/2",
  "text": "01    Build the arms\nCheck     Ubuntu and USB\nMatch the cables to the two arms\nUbuntu PC\npython3 00_Getting_Started/check_devices.py\npython3 01_Hardware/check_ports.py\nFind the devices\nLocate both serial controllers and the camera.\nTrace each cable to its physical label.\nRead the serial listing\nCheck read/write access and the stable by-id or\nby-path names. Port numbers can change.\nTwo ports are visible. How do you know which one belongs to the leader?"
 },
 {
  "title": "Register a new station",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/3",
  "text": "01    Build the arms\nTutor only     Motor IDs\nRegister a new station\nTutor at the student PC\npython3 01_Hardware/identify_arms.py --setup\nRecord the physical bench\nEnter its ID, then the labelled paths for leader,\nfollower and camera in that order.\nReview before saving\nConfirm distinct controllers and the intended\ncamera. Type SAVE to create\nStation/station.json.\nSkip setup on a registered bench. Ask the tutor to review any changed device."
 },
 {
  "title": "Match each motor to its joint",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/3",
  "text": "01    Build the arms\nMotor IDs\nMatch each motor to its joint\nStandard SO-101 gearing. Read the label on your actual kit before fitting a motor.\nMotor ID\nJoint\nLeader\nFollower\n1\nShoulder pan\n1:191\n1:345\n2\nShoulder lift\n1:345\n1:345\n3\nElbow flex\n1:191\n1:345\n4\nWrist flex\n1:147\n1:345\n5\nWrist roll\n1:147\n1:345\n6\nTrigger or gripper\n1:147\n1:345\nThe leader has three gear ratios. Which motor belongs at its shoulder lift?"
 },
 {
  "title": "Give each new motor its own ID",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/3",
  "text": "01    Build the arms\nTutor only     Motor IDs\nGive each new motor its own ID\nOnly the tutor programs loose, unconfigured servos. A prepared kit skips this step.\nRead the label\nCheck the gear ratio\nConnect one servo\nWith your tutor\nAssign its ID\nFollow the prompt\nLabel the case\nRole and joint number\nNever run the ID wizard on a connected chain of motors."
 },
 {
  "title": "Program one loose motor at a time",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/3",
  "text": "01    Build the arms\nTutor only     Motor IDs\nProgram one loose motor at a time\nTutor with an unconfigured kit\npython3 01_Hardware/setup_motors.py --arm follower\npython3 01_Hardware/setup_motors.py --arm leader\nChoose the correct line\nUse the command for the set in front of you.\nConfirm SETUP follower or SETUP leader for\nthat role.\nFollow the wizard\nMatch the requested motor and gear label. The\nwizard may begin at joint 6. Label each\nconfigured motor.\nThis writes motor settings. Finish one arm’s set before switching to the other."
 },
 {
  "title": "J1   Seat the base motor",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/4/base",
  "text": "01    Build the arms\nPower off     Assembly 1 of 8\nJ1   Seat the base motor\nJoint 1 on the follower\nMotor horn\nFit the two horns\nThe horns are the discs that join a\nmotor to a link. Secure the upper one\nwith an M3 × 6 screw.\nSeat the base motor\nUse four M2 × 6 screws, two above\nand two below. Fit the holder and\ncheck the foot sits flat.\nCan the base sit flat without pinching the lead?"
 },
 {
  "title": "J2   Attach the upper arm",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/4/shoulder",
  "text": "01    Build the arms\nPower off     Assembly 2 of 8\nJ2   Attach the upper arm\nJoint 2 on the follower\nShoulder pivot\nSeat motor 2\nFit the shoulder holder. Insert the\nmotor from above and align both\nhorns.\nAttach the upper arm\nUse four M2 × 6 screws for the case.\nOn the standard kit, each side of the\nlink takes four M3 × 6 screws.\nRecheck L2 on the leader. Its gearing differs from L1 and L3."
 },
 {
  "title": "J3   Connect the forearm",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/4/elbow",
  "text": "01    Build the arms\nPower off     Assembly 3 of 8\nJ3   Connect the forearm\nJoint 3 on the follower\nElbow pivot\nFind the elbow\nFit motor 3 to the upper arm. Fasten\nthe case with four M2 × 6 screws.\nAttach the forearm\nUse four M3 × 6 screws on each side.\nRoute the wire through the clips with\nslack at the bend.\nTrace the upper arm to the elbow. Which link continues to the wrist?"
 },
 {
  "title": "J4   Build the bending wrist",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/4/flex",
  "text": "01    Build the arms\nPower off     Assembly 4 of 8\nJ4   Build the bending wrist\nJoint 4 on the follower\nWrist hinge\nFit the holder\nSlide the wrist holder over the\nforearm. Fit motor 4 and check that\nboth horns sit correctly.\nCheck the connector\nCheck the plug before you close the\nholder. Secure the servo case with\nfour M2 × 6 screws.\nPoint along the hinge. Which way will the jaws tilt when this joint bends?"
 },
 {
  "title": "J5   Fit the rotating wrist",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/4/roll",
  "text": "01    Build the arms\nPower off     Assembly 5 of 8\nJ5   Fit the rotating wrist\nJoint 5 on the follower\nRotating seam\nSeat motor 5\nFit it lengthwise in the wrist holder\nwith two M2 × 6 front screws.\nUse a single horn\nFasten it with one M3 × 6 screw. Join\nthe wrist to J4 and keep the cable\nclear of the seam.\nJ4 bends the wrist. J5 turns the tool around its own axis. Find both axes."
 },
 {
  "title": "J6   Fit the follower gripper",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/4/gripper",
  "text": "01    Build the arms\nPower off     Assembly 6 of 8\nJ6   Fit the follower gripper\nJoint 6 on the follower\nJaw pivot\nFit the fixed jaw\nUse four M3 × 6 screws at the wrist.\nSeat motor 6 with two M2 × 6 screws\non each side.\nAlign the moving jaw\nFit both horns and attach the moving\nfinger. Inspect the two tips and the\ncable from the front.\nKeep your hands clear of the jaws whenever the arm has power."
 },
 {
  "title": "J6   Fit the leader handle",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/4/trigger",
  "text": "01    Build the arms\nPower off     Assembly 7 of 8\nJ6   Fit the leader handle\nLeader handle\nTrigger pivot\nFit the handle\nUse four M3 × 6 screws for the\nbracket and one M2 × 6 screw for the\ngrip.\nAttach the trigger\nSeat the servo, secure its horn and fit\nthe trigger. Run the lead back\ntowards the wrist.\nWhich part of the leader tells the follower how far to open its jaws?"
 },
 {
  "title": "Check the cable route on both arms",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/4/wiring",
  "text": "01    Build the arms\nPower off     Assembly 8 of 8\nCheck the cable route on both arms\nLeader wiring\nCable loop\nTrace one chain\nFollow each controller to motor 1 and\nthen through motors 2 to 6. Match\nconnector orientation to board\nmarkings.\nInspect every bend\nKeep slack at the elbow and wrist.\nUse the clips and check that no lead\ncrosses a moving seam.\nKeep power off. Have the tutor check both cable routes before reconnecting."
 },
 {
  "title": "Check the leads in two different poses",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/4",
  "text": "01    Build the arms\nPower off     Assembly photos\nCheck the leads in two different poses\nFollower\nTrace the elbow cable.\nLeader\nFind the grip lead.\nFollower upright\nLook beneath the\nforearm.\nLeader upright\nCheck wrist slack.\nCompare the photos first. Never force a joint past resistance."
 },
 {
  "title": "Fit the fixed camera if your kit uses this mount",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/4",
  "text": "01    Build the arms\nOptional     Assembly photos\nFit the fixed camera if your kit uses this mount\nLens side\nFace the lens towards\nthe work area.\nBoard side\nInspect the four corner\nfixings.\nUpper joint\nSupport the camera\nhead.\nLower joint\nSecure the support and\ncheck the view.\nUse the supplied mount. Keep the camera fixed for every take."
 },
 {
  "title": "Which camera view will ACT use?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/5",
  "text": "01    Build the arms\nCalibration and RGB\nWhich camera view will ACT use?\nFixed camera\nOur class records the front view from one position.\nWrist camera\nThe public example in the intro moves with the\ngripper.\nWhat would change in the image if someone moved the camera between recordings?"
 },
 {
  "title": "Set a reference for each arm",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/5",
  "text": "01    Build the arms\nTutor check     Calibration and RGB\nSet a reference for each arm\nFollower example\nSupport the links and identify the six channels.\nLeader example\nMatch the corresponding joints and the trigger.\nCalibration maps readings to a reference and range. It does not drive the arm to zero."
 },
 {
  "title": "Calibrate only a new or changed arm",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/5",
  "text": "01    Build the arms\nTutor only     Calibration and RGB\nCalibrate only a new or changed arm\nTutor after the mechanical check\npython3 01_Hardware/zero_calibration.py --arm follower\npython3 01_Hardware/zero_calibration.py --arm leader\nWork on one role\nCheck the label, support the arm and confirm\nCALIBRATE follower or CALIBRATE leader as\nappropriate.\nFollow the prompts\nRecord the reference pose and usable joint\nrange. Check the resulting files in\nStation/calibration/.\nSkip calibration if the tutor has already checked both references."
 },
 {
  "title": "Verify the two arm identities",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/5",
  "text": "01    Build the arms\nCheck     Calibration and RGB\nVerify the two arm identities\nUbuntu PC\npython3 01_Hardware/identify_arms.py\nMatch all three devices\nRead the leader, follower and camera paths.\nTrace both controller labels one last time.\nRead both calibration lines\nLook for local calibration present for each arm.\nIf a file is missing, ask the tutor to check the\nstation.\nA saved reference only proves the file exists. Who checks the actual bench?"
 },
 {
  "title": "Check the live image in Rerun",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/5",
  "text": "01    Build the arms\nCheck     Calibration and RGB\nCheck the live image in Rerun\nUbuntu PC\npython3 01_Hardware/check_camera.py\nCheck the frame\nFind both fingertips, the cube and the container.\nThe class camera uses 640 × 480 pixels at a\nnominal 30 fps.\nCheck for a live image\nShow a card at the edge of the view, outside\nthe arm’s reach. Verify the change, then press\nQ in the terminal.\nClose the preview before any program tries to use the same camera."
 },
 {
  "title": "How do encoder counts become angles?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/read",
  "text": "01    Build the arms\nOptional     Further reading\nHow do encoder counts become angles?\n360° × 512 ÷ 4,096 = 45°\nImagine an encoder with 4,096 equal counts per turn. A change of 512 counts is one eighth\nof a turn.\nIn the SDK\nunit = arm(config, role)\nunit.calibrate()\nWhat it means\nA reference offset changes the angle we report\neven when the physical arm stays still.\nHow many degrees would 1,024 counts represent in this example?"
 },
 {
  "title": "Reading the gripper",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#hardware/quiz",
  "text": "01    Build the arms\nKnowledge check\nReading the gripper\nThe fingers close. What would prove that the cube moved?\nA\nA close command\nB\nThe measured gripper opening\nC\nImages showing the cube rise\nChoose one observation and explain what it proves."
 },
 {
  "title": "Before either arm moves",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#control/1",
  "text": "02    Control motion\nTutor check     Safety roles\nBefore either arm moves\nChoose one operator and one observer. Give the observer a clear view of the follower.\nLocate the stop\nObserver points it out\nAlign both arms\nTutor checks the poses\nCheck clearance\nOnly one operator\nA keyboard exit cannot replace the physical stop. Ask the tutor to clear the bench."
 },
 {
  "title": "Who chooses the next movement?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#control/2",
  "text": "02    Control motion\nTeleoperation\nWho chooses the next movement?\nIn teleoperation, a person guides the leader. Watch what comes back from the follower.\nLeader\nThe person moves it\nComputer\nRead six channels\nController\nRelay the target\nFollower\nMeasure the response\nMove one finger in the air. Which signal should change before the follower responds?"
 },
 {
  "title": "Try one small movement",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#control/2",
  "text": "02    Control motion\nSupervised     Teleoperation\nTry one small movement\nUbuntu PC\npython3 02_Teleoperation/teleoperate.py\nBefore START\nClose camera preview. With the tutor, align the\nstarting poses and check that the follower’s\npath is clear.\nDuring practice\nAfter clearance type START. Move the leader a\nlittle. Watch the gripper target and measured\nopening in Rerun.\nKeep the terminal active for the next exercise. Use Q to exit when safe."
 },
 {
  "title": "Teach two nearby waypoints",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#control/2",
  "text": "02    Control motion\nSupervised     Teleoperation\nTeach two nearby waypoints\nA waypoint stores one measured pose. Use a clear path on an empty bench.\nPose A\nPress P at the starting\npose.\nPose B\nMove a little. Press P\nagain.\nReturn\nGuide the leader back to\nA.\nSave\nPress Q when safe.\nFind practice_points.json. It takes at least two marks to save a new path."
 },
 {
  "title": "Run the saved path one point at a time",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#control/3",
  "text": "02    Control motion\nSupervised     Stored waypoints\nRun the saved path one point at a time\nUbuntu PC\npython3 02_Teleoperation/programmed_motion.py\nReview the entire path\nCheck the printed points with the tutor. Start at\npose A with the work area empty. Type START\nonly after clearance.\nAdvance one point\nPress N once and wait for the motion to settle.\nUse N for the next point. Exit with Q after the\nlast one.\nWhich instruction would move the target if someone moved the cube?"
 },
 {
  "title": "When should the gripper close?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#control/4",
  "text": "02    Control motion\nThree control methods\nWhen should the gripper close?\nCompare the source of the next target in each control method.\nTeleoperation\nA person moves the trigger.\nProgrammed motion\nThe saved list specifies the pose.\nLearned policy\nA model reads the scene and the\narm.\nWhich method could react to a new picture without a person choosing the next move?"
 },
 {
  "title": "Why can two targets differ?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#control/read",
  "text": "02    Control motion\nOptional     Further reading\nWhy can two targets differ?\n20° + min(6°, 3°) = 23°\nA joint measures 20°. The leader requests 26°. A 3° limit on that update makes the sent\ntarget 23°.\nIn the SDK\nsent = follower.send_action(\ndict(zip(KEYS, wanted.tolist()))\n)\napplied = ordered(sent)\nWhat it means\nThe next encoder reading tells us how far the\njoint actually moved. The target alone cannot tell\nus.\nWhich of 20°, 26° and 23° becomes the action in the dataset?"
 },
 {
  "title": "A cube moves between two attempts",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#control/quiz",
  "text": "02    Control motion\nKnowledge check\nA cube moves between two attempts\nA waypoint program misses a moved cube. Why?\nA\nIt kept the same targets\nB\nThe camera changed the targets\nC\nThe gripper forgot its calibration\nThink about what the waypoint program reads before it moves."
 },
 {
  "title": "What counts as a successful placement?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#workflow/1",
  "text": "03    Plan 50 takes\nDiscuss     Define success\nWhat counts as a successful placement?\nKeep the container fixed. Watch the cube from the first grasp until after release.\nGrasp\nClose around the cube\nLift\nCube leaves the table\nRelease\nCube enters the bin\nVerify\nCube stays inside\nThe gripper opens over the container, but the cube bounces out. Does that count?"
 },
 {
  "title": "Trace one decision through the workflow",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#workflow/2",
  "text": "03    Plan 50 takes\nLearning workflow\nTrace one decision through the workflow\nUse the instant just before the gripper closes as your example.\nDemonstrate\nA human chooses\nCollect\nRecord examples\nTrain\nFit the policy\nDeploy\nAct on a new scene\nEvaluate\nCount all attempts\nAfter training, what can the robot still observe when you let go of the leader?"
 },
 {
  "title": "What should the model see?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#workflow/2",
  "text": "03    Plan 50 takes\nLearning workflow\nWhat should the model see?\nObservation\nThe front camera shows the cube and fingers. Five joint\nangles and the gripper opening describe the arm.\nTraining answer\nEach demonstration shows which targets the controller sent\nnext. ACT uses these targets during training.\nNew prediction\nAt test time the model receives a fresh observation and\nproposes its own sequence.\nHide the future human action. Could the arm still read both of its inputs?"
 },
 {
  "title": "How will you spend 50 demonstrations?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#workflow/3",
  "text": "03    Plan 50 takes\nPractice     Design the dataset\nHow will you spend 50 demonstrations?\nChoose the starts, operators, speeds and paths as a team.\nChoose starts\nWhere could the cube\nbegin?\nVary the motion\nWho will demonstrate?\nSelect 50 takes\nWhich examples will you\nkeep?\nPredict a failure\nWhat might the arm\nmiss?\nName one failure you expect. What would change your mind?"
 },
 {
  "title": "Separate practice from the common test",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#workflow/3",
  "text": "03    Plan 50 takes\nDesign the dataset\nSeparate practice from the common test\nYour choices shape the training data. The tutor sets the same test for every team.\nDecision\nWorkshop 1 training\nWorkshop 2 test\nHow many?\n50 distinct demonstrations\n20 trials, one per position\nCube starts\nYour team chooses the mix.\nThe tutor uses the same 20 starts.\nBucket\nKeep the destination fixed.\nKeep it in the same position.\nEvidence\nReview the selected examples.\nCount successful placements.\nIf 16 of 20 trials succeed, what percentage will your team report?"
 },
 {
  "title": "More starts or more repetition?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#workflow/read",
  "text": "03    Plan 50 takes\nOptional     Further reading\nMore starts or more repetition?\n10 × 5 = 5 × 10 = 50\nPlan A covers ten starts five times each. Plan B covers five starts ten times each.\nIn the SDK\nx = prepare(batch, stats, \"cpu\",\ntraining=False)\ny = model.predict_action_chunk(x)\nWhat it means\nPlan A covers more places. Plan B gives you\nmore chances to compare the same movement.\nNeither split is required.\nWhich plan fits your prediction, and what might it miss?"
 },
 {
  "title": "Training data and live observations",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#workflow/quiz",
  "text": "03    Plan 50 takes\nKnowledge check\nTraining data and live observations\nWhich input should be hidden at prediction time?\nA\nThe current camera image\nB\nThe next human action\nC\nThe current gripper opening\nChoose what you must hide when the model makes its own prediction."
 },
 {
  "title": "What goes into one recording?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#data/1",
  "text": "04    Record and review\nRecord a take\nWhat goes into one recording?\nOne take captures a complete attempt. Each moment links an image to numbers.\nImage\nWhat the front camera\nsaw\nState\nWhat the encoders\nmeasured\nAction\nWhat the controller sent\nTime\nWhen each reading\narrived\nPoint to the measurement that would show the fingers still partly open."
 },
 {
  "title": "Start your first recording",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#data/1",
  "text": "04    Record and review\nSupervised     Record a take\nStart your first recording\nUbuntu PC\npython3 03_Data_Collection/record.py\nPrepare the task\nExit practice and camera preview. Set up the\ncube and fixed container while the tutor\nconfirms the station is safe.\nUse one program\nThe recorder already runs teleoperation. Check\nthe two starting poses. After clearance type\nSTART.\nUse this command for a new dataset. If takes already exist, use record.py --resume."
 },
 {
  "title": "Record just the pick and place",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#data/1",
  "text": "04    Record and review\nPractice     Record a take\nRecord just the pick and place\nPress Enter twice, with one complete demonstration between the two presses.\nEnter\nStart before the\napproach.\nPick up\nLift the cube clear of the\ntable.\nPlace\nRelease it into the fixed\ncontainer.\nEnter\nFinish and save the take.\nWait for “Saved take” and write down the number. The first take is 0."
 },
 {
  "title": "Keep this take or leave it out?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#data/1",
  "text": "04    Record and review\nRecord a take\nKeep this take or leave it out?\nMake the selection after the second Enter. Both choices keep the saved file.\nKey\nEffect\nWhat to check\nS\nSelect this take for training.\nCheck the selected count.\nR\nLeave this take out.\nKeep the original for review.\nC\nResume leader control.\nFirst match the two poses.\nQ\nExit the recorder.\nFinish the take before quitting.\nAfter take 0, finish your selection and exit with Q so you can review it."
 },
 {
  "title": "Find the recording on your USB",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#storage",
  "text": "04    Record and review\nFile locations\nFind the recording on your USB\nLook inside Data/team03/workshop01/ and substitute your own team number.\nAfter finishing take 0\ntakes/\n000000.npz\nselected.json\npractice_points.json\nInside the take\nFrames, measured state, requested targets, sent\nactions and four host timestamps travel together.\nInside the selection\nselected.json lists the take numbers you chose. A\nrecording can exist without appearing in this list.\nIf the first take stays unselected, you can still open its saved file."
 },
 {
  "title": "Replay take 0 in Rerun",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#data/2",
  "text": "04    Record and review\nCheck     Rerun timeline\nReplay take 0 in Rerun\nUbuntu PC\npython3 03_Data_Collection/visualize.py --episode 0\nOpen a saved take\nUse the number in the save message. Change\n0 if you want to review another attempt.\nMove the time cursor\nChoose the elapsed timeline. Pause where the\nfingers begin to close, then advance through\nthe lift.\nFind the frame, the gripper target and the measured opening for the same moment."
 },
 {
  "title": "Read the Rerun window",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#data/2",
  "text": "04    Record and review\nRerun timeline\nRead the Rerun window\nImage\nFind the cube in the camera view.\nTraces\nCompare each target with its\nmeasurement.\nTimeline\nDrag the cursor through the closing\nmotion.\nWhat happened to the cube just after the fingers closed?"
 },
 {
  "title": "Which line should you follow?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#data/2",
  "text": "04    Record and review\nRerun timeline\nWhich line should you follow?\nExpand the gripper signals in a recording from your own bench.\nRerun signal\nWhat it means\ngripper/requested\nThe opening the leader asked for.\ngripper/target\nThe target the controller sent to the follower.\ngripper/measured\nThe opening the follower reported.\nfront\nThe camera view of the arm and the cube.\nWhy might the requested opening differ from the target that was sent?"
 },
 {
  "title": "Follow the red cube through three frames",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#data/3",
  "text": "04    Record and review\nRead a real grasp\nFollow the red cube through three frames\n6.00 s     Frame 180\nTarget 31.69     Measured 31.24\n9.00 s     Frame 270\nTarget 1.17     Measured 13.69\n12.00 s     Frame 360\nTarget 25.85     Measured 25.60\nThe target is small at 9 seconds. Where is the cube at 12 seconds?"
 },
 {
  "title": "What does the gap at 9 seconds mean?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#data/3",
  "text": "04    Record and review\nRead a real grasp\nWhat does the gap at 9 seconds mean?\nPublic SO-101 wrist recording. Values are in dataset units.\n13.69 − 1.17 = 12.52\nThe difference does not measure grip force. Look for evidence in the next frames."
 },
 {
  "title": "Resume without losing your first take",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#data/4",
  "text": "04    Record and review\nPractice     Select 50 takes\nResume without losing your first take\nUbuntu PC\npython3 03_Data_Collection/record.py --resume\nReview the saved list\nBefore control starts, type M and enter the take\nnumber to switch its selection on or off. Check\nthe updated count.\nContinue or exit\nUse Q at the management prompt to exit. To\nrecord again, follow the Enter prompts and\nrepeat the supervised start.\nAt 50 selected takes, remove one from the list before you add a replacement."
 },
 {
  "title": "Choose 50 distinct demonstrations",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#data/4",
  "text": "04    Record and review\nPractice     Select 50 takes\nChoose 50 distinct demonstrations\nWork in short batches. Check a few takes before repeating the same mistake 50 times.\nRecord\nFinish each attempt.\nReview\nLook for a lift and\nrelease.\nSelect\nKeep useful examples.\nCheck\nCount the selected IDs.\nA team has takes 0 to 52 and leaves out three. How many did it select?"
 },
 {
  "title": "Inspect the selected recordings",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#data/4",
  "text": "04    Record and review\nCheck     Select 50 takes\nInspect the selected recordings\nUbuntu PC\npython3 03_Data_Collection/inspect_dataset.py\nRead each line\nCheck the take number, frame count, average\nrate and longest gap. Reopen a suspicious\ninterval in Rerun.\nCheck the selection\nLook for 50/50 selected. Records must share\nthe station identity, calibration and task.\nThe checker tests data integrity. You decide whether each take teaches the task."
 },
 {
  "title": "Why did this export stop?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#data/4",
  "text": "04    Record and review\nWorked example     Select 50 takes\nWhy did this export stop?\nThe software test used one public recording. The image data were readable.\nRecorded inspection result\nTake 000     533 frames\n30.0 Hz     longest gap 33.3 ms\n1/50 selected\nStopped: Select exactly 50\ndistinct takes before export.\nRead the count\nOne selected take leaves 49 more to choose. A\nhigh frame count cannot replace distinct\ndemonstrations.\nFix the cause\nUse record.py --resume to review the selection or\nrecord more examples. Run the inspection again.\nCan one recording with 533 frames count as 50 demonstrations?"
 },
 {
  "title": "Export the selected LeRobot dataset",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#data/5",
  "text": "04    Record and review\nPractice     Export to USB\nExport the selected LeRobot dataset\nUbuntu PC\npython3 03_Data_Collection/inspect_dataset.py --export\nConfirm the selection\nAfter the checks pass and the team agrees on\n50 distinct takes, type EXPORT. Leave the\nUSB connected.\nWait for the folder path\nRead the version path in the terminal. If you\nlater change the selected list, export again.\nThe line “Ready for upload” names a local export. The USB carries it to the GPU."
 },
 {
  "title": "Check the export before you unplug",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#data/5",
  "text": "04    Record and review\nExport to USB\nCheck the export before you unplug\nUse your own group and the version folder the terminal printed.\nData/team03/workshop01/\ntakes/\nselected.json\nexport.json\nexports/\n<version>/\ndata/     videos/\nmeta/     manifest.json\nCheck the contents\nvideos holds the front view. data holds states,\nactions and times. meta describes the dataset.\nCheck the version\nexport.json points to this export. manifest.json lists\nthe selected files and their checksums.\nWait for the prompt. Eject the USB in Files and take the entire drive to the RTX 4090."
 },
 {
  "title": "How much time passed between frames?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#data/read",
  "text": "04    Record and review\nOptional     Further reading\nHow much time passed between frames?\n1,000 ms ÷ 30 ≈ 33.3 ms\nAt 30 frames per second, 100 ms spans about three nominal frame intervals.\nIn the SDK\ndelta = np.diff(d[\"clocks\"][:, 0]) / 1e9\nlongest_ms = 1000 * delta.max()\nWhat it means\nThe export uses a regular timeline. Inspect the\noriginal host times to find longer gaps around the\ngrasp.\nWhich movement might a long gap hide?"
 },
 {
  "title": "A gripper that barely moves",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#data/quiz",
  "text": "04    Record and review\nKnowledge check\nA gripper that barely moves\nYou see a close command and little change in opening. What can you\nconclude?\nA\nThe cube is secure\nB\nThe motor is broken\nC\nWe need more evidence\nUse the camera and the next few measurements to explain your choice."
 },
 {
  "title": "What does ACT learn from one example?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/1",
  "text": "05    Train and deploy\nHow ACT learns\nWhat does ACT learn from one example?\nACT stands for Action Chunking with Transformers. One prediction contains a sequence of targets.\nObserve\nImage and joint state\nPredict\n30 future targets\nCompare\nError against the demo\nImprove\nUpdate the weights\nIf ACT receives one image and six readings, which values is it trying to predict?"
 },
 {
  "title": "Take your drive to the RTX 4090",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/2",
  "text": "05    Train and deploy\nAt the 4090\nTake your drive to the RTX 4090\nOpen the same SO101_ACT_Workshop folder on the assigned Ubuntu computer.\nTeam USB\nBring the original drive.\nCheck\nMatch the export and\nteam.\nGPU computer\nTrain from its local SSD.\nReturn\nVerify the model on USB.\nUse the assigned account. It holds the GPU software cache and the recovery copy."
 },
 {
  "title": "Launch one ACT training job",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/2",
  "text": "05    Train and deploy\nAt the 4090\nLaunch one ACT training job\nRTX 4090 workstation\nbash Start_4090.sh\nBefore you start\nOpen the terminal in the USB project folder.\nYour tutor should have prepared this account\nand checked the GPU.\nRead the first checks\nFind your group, the job ID and “50 episodes\nverified on the SSD”. Keep the USB inserted\nand terminal open.\nIf a check fails, ask the tutor to read the error before you retry."
 },
 {
  "title": "What runs behind the launcher?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/2",
  "text": "05    Train and deploy\nUnder the hood     At the 4090\nWhat runs behind the launcher?\nRead this sequence once. The launcher runs the steps for you.\nStart_4090.sh\nbash Start_Ubuntu.sh --check-only\n04_Training/stage_dataset.py\nServer/setup_4090.sh\n04_Training/train_act.py\nBefore training\nThe program verifies the manifest and checks all\n50 selected sources before copying the export to\nthe local SSD.\nAfter training\nThe worker saves and reloads the result. The\nlauncher returns a verified copy to the original\ndrive.\nDo not launch these Python files as extra training jobs."
 },
 {
  "title": "Which files stay on each computer?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#storage",
  "text": "05    Train and deploy\nFile locations\nWhich files stay on each computer?\nBoth machines use a private cache under ~/.cache/so101-lab/. The USB holds the course project.\nLocation\nContents\nPurpose\nTeam USB\nSDK, State, Station, Data and Models\nKeep the project together.\nStudent PC\nUnpacked Python runtime\nRun control, review and CPU checks.\nGPU account\nRuntime, CUDA and vision weights\nReuse the prepared environment.\nGPU job folder\ndataset/ and Server/\nTrain from the local SSD.\nGPU job folder\nmodel/ and status.json\nRecover a failed return.\nIf the drive fills up during the return, where is the saved model?"
 },
 {
  "title": "Read one training example",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/3",
  "text": "05    Train and deploy\nWhile training     Training progress\nRead one training example\nWhat ACT sees\nOne front RGB frame and six measured values describe\nthe scene and the arm.\nWhat ACT predicts\nIt predicts 30 rows. Each row gives five joint targets and a\ngripper target.\nWhat the teacher provides\nThe 30 corresponding demonstrated targets supply the\nanswers for training.\nAt a nominal 30 Hz, how many seconds do 30 target rows represent?"
 },
 {
  "title": "Compare the class training settings",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/3",
  "text": "05    Train and deploy\nWhile training     Training progress\nCompare the class training settings\nAll teams use the same ACT preset. Each team chooses its own 50 demonstrations.\nSetting\nClass value\nMeaning\nBatch size\n8\nUp to eight examples per update.\nAction chunk\n30 targets\nAbout one second at 30 Hz.\nVisual model\nResNet-18\nStarts with ImageNet weights.\nOptimizer\nAdamW\nLearning rate 0.00001.\nRandom seed\n42\nA shared starting value.\nStop rule\n20,000 updates or 50 min\nWhichever limit comes first.\nRecord the actual step count and stop reason. Equal time can yield different counts."
 },
 {
  "title": "Read a progress line",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/3",
  "text": "05    Train and deploy\nWhile training     Training progress\nRead a progress line\nThe first update prints a report. The program then prints every 100 updates.\nFields in the terminal\nstep / 20000\nloss\nelapsed seconds\nStep and elapsed time\nWrite down two reports from your run. How many\nupdates did the GPU finish between them?\nLoss\nLoss measures how well the model fits its training\nobjective. A lower value alone cannot prove a\nsuccessful pick.\nWhat evidence would you need to claim that your policy works on the robot?"
 },
 {
  "title": "What makes the training stop?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/3",
  "text": "05    Train and deploy\nWhile training     Training progress\nWhat makes the training stop?\nstep_target\nTraining reached the preset of 20,000 updates.\ntime_limit\nThe optimisation budget ended first. Record the smaller\nnumber of completed updates.\nAn interruption\nA stopped process or a partial folder is different. Check the\njob status with the tutor.\nHow many examples are in 16,300 full batches of eight?"
 },
 {
  "title": "How does the model learn from an error?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/read",
  "text": "05    Train and deploy\nOptional     Further reading\nHow does the model learn from an error?\n(0.1 + 0.2 + 0.3) ÷ 3 = 0.2\nSuppose three errors are 0.1, −0.2 and 0.3. Taking absolute values stops positive and\nnegative errors from cancelling.\nIn the SDK\nloss, terms = model(x)\noptimizer.zero_grad(set_to_none=True)\nloss.backward()\noptimizer.step()\nWhat it means\nThis example illustrates the action error. ACT\nalso has a term that regularises its internal\nrepresentation.\nWhat would a lower training loss leave untested?"
 },
 {
  "title": "Try a shorter action chunk",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/read",
  "text": "05    Train and deploy\nOptional     Further reading\nTry a shorter action chunk\nAt a fixed 30 Hz, divide the number of targets by 30 to get the nominal duration.\n15 targets\n0.5 seconds\n30 targets\n1 second\n60 targets\n2 seconds\nUse the web slider to compare durations. Leave the actual class preset at 30."
 },
 {
  "title": "How a model reaches the USB",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/4",
  "text": "05    Train and deploy\nVerify the model\nHow a model reaches the USB\nThe launcher checks the result before marking it as the current model.\nSave on SSD\nPreserve a local result\nCopy to USB\nReturn to original drive\nCheck the copy\nRead it back on CPU\nMark it ready\nWrite current.json\nWait for USB MODEL VERIFIED and the terminal prompt before ejecting the drive."
 },
 {
  "title": "Find your team’s model",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/4",
  "text": "05    Train and deploy\nVerify the model\nFind your team’s model\nFor team 03, open Models/team03/ on the original USB drive.\nModels/team03/\ncurrent.json\nteam03-<version>/\nmodel.safetensors\nconfig.json\nprocessing.json\nrun.json\nchecksums.json\nFollow the pointer\nRead the job value in current.json. It names this\nteam’s model folder.\nCheck the receipt\nIn run.json, find steps, stop_reason and\ntraining_seconds. Record the actual values.\nKeep the entire folder. The model needs its scaling rules too."
 },
 {
  "title": "What is inside the model folder?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/4",
  "text": "05    Train and deploy\nVerify the model\nWhat is inside the model folder?\nThe five files belong together. The parent folder holds current.json.\nFile\nWhat to look for\nmodel.safetensors\nThe weights learned from your demonstrations.\nconfig.json\nThe ACT architecture and policy settings.\nprocessing.json\nThe scaling rules for images, joint states and actions.\nrun.json\nThe dataset identity, update count and stop reason.\nchecksums.json\nFile fingerprints used to check integrity.\nWhich file explains how to turn a prediction back into a joint target?"
 },
 {
  "title": "If the training process stops",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/4",
  "text": "05    Train and deploy\nRecovery only     Verify the model\nIf the training process stops\nRTX 4090 workstation\npython3 04_Training/monitor_training.py\nCheck the original session\nFirst read the foreground terminal. Use this\ncommand with your tutor after the main process\nhas ended.\nRead the last saved status\nMatch the team, drive and job. An incomplete\nrun needs review. The monitor does not start\ntraining.\nKeep the SSD result and error text. Do not start a second job to clear an error."
 },
 {
  "title": "If only the USB copy failed",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/4",
  "text": "05    Train and deploy\nRecovery only     Verify the model\nIf only the USB copy failed\nRTX 4090 workstation\npython3 04_Training/return_model.py\nConfirm an SSD save\nReturn to the original GPU account with the\nsame USB. Ask the tutor to resolve the space\nor connection issue.\nRetry the return\nRun the command once. Wait for USB MODEL\nVERIFIED and the shell prompt. Eject through\nFiles.\nThis copies an existing result. It cannot create a missing trained model."
 },
 {
  "title": "Reopen the policy on the student PC",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/5",
  "text": "05    Train and deploy\nCheck     Back at the bench\nReopen the policy on the student PC\nOriginal Ubuntu PC\npython3 05_Deployment/load_model.py\nReturn to the original bench\nSafely eject at the GPU, insert the same USB\nhere and open a terminal in\nSO101_ACT_Workshop.\nCompare the result\nFind the job name, updates and stop reason.\nMatch all three with the training record on your\ndrive.\nCan you point to the exact model folder that the program loaded?"
 },
 {
  "title": "Make a prediction from a saved take",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/5",
  "text": "05    Train and deploy\nOffline check     Back at the bench\nMake a prediction from a saved take\nOriginal Ubuntu PC\npython3 05_Deployment/predict.py --no-send --episode 0\nUse the first saved example\nThe script reads the first image and measured\nstate from take 0. Use a different saved number\nif needed.\nRead the proposal\nCompare Current with First proposed target.\nFind 30 targets with six values in each row.\nThe arm has not moved. What does this prediction check, and what remains untested?"
 },
 {
  "title": "Check a live observation without moving",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/5",
  "text": "05    Train and deploy\nTutor check     Back at the bench\nCheck a live observation without moving\nOriginal Ubuntu PC\nbash Deploy.sh --no-send\nOnly with the tutor\nClose any practice or recording process. Verify\nthe original robot, calibration and fixed camera.\nKeep the workspace clear.\nType CHECK when cleared\nRead the measured pose, first prediction and\nlatency. The program exits without sending a\ntarget.\nStop here for the normal Workshop 1 handover. A prediction is not a successful grasp."
 },
 {
  "title": "How a supervised trial starts",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/6",
  "text": "05    Train and deploy\nPreview only     Supervised trial\nHow a supervised trial starts\nTutor-led preview at the original bench\nbash Deploy.sh\nCHECK reads the scene\nAt an approved station, inspect the live\nprediction, starting pose and clearance with the\ntutor.\nDEPLOY can move the arm\nOnly the designated operator may confirm one\ncleared trial. The software loop lasts up to 25\nseconds.\nWorkshop 2 covers the challenge workbench and all 20 scored trials."
 },
 {
  "title": "When does the robot look again?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/6",
  "text": "05    Train and deploy\nPreview only     Supervised trial\nWhen does the robot look again?\nThe deployment program uses a short part of each prediction before taking a new observation.\nObserve\nRead a fresh image and\njoint state.\nPredict\nACT proposes 30 rows.\nAct\nUse up to 10 rows.\nObserve again\nRead the new scene.\nIf the cube slips after a grasp, which observation could reveal the change?"
 },
 {
  "title": "Prediction time and motion time",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/quiz",
  "text": "05    Train and deploy\nKnowledge check\nPrediction time and motion time\nA model predicts 30 targets at 30 Hz. How much motion does the chunk\ncover?\nA\nOne second\nB\nThirty seconds\nC\nSix seconds\nSeparate the time covered by a prediction from the time needed to compute it."
 },
 {
  "title": "What will you bring to Workshop 2?",
  "guide": "https://eddy-yang.github.io/so101-act-workshop/#training/4",
  "text": "05    Train and deploy\nExit check     Model handover\nWhat will you bring to Workshop 2?\nYour original USB drive\nAfter USB MODEL VERIFIED, find current.json and the\nfolder it names. Keep Data, State and Station on the drive.\nYour training record\nShow the update count and stop reason in run.json.\nReopen a prediction from a saved take.\nOne testable idea\nWhere might the arm miss? Explain how your 50\ndemonstrations led you to that prediction.\nNext time we’ll build the test bench. All teams get the same 20 starts and a fixed\nbucket."
 }
]
