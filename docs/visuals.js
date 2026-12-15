// Diagram nodes use the course's original pixel illustrations. Labels carry the technical meaning.
const chapterNames = ['Build the arms', 'Control motion', 'Plan 50 takes', 'Record and review', 'Train and deploy'];
const outcomes = [
  'Assemble the pair and check the camera.',
  'Compare a human with a waypoint list.',
  'Choose what the robot should learn.',
  'Inspect signals and export your data.',
  'Bring a verified policy back on USB.'
];
const stepLabels = [
  ['Meet the kit', 'Ubuntu and USB', 'Motor IDs', 'Assembly photos', 'Calibration and RGB'],
  ['Safety roles', 'Teleoperation', 'Stored waypoints', 'Three control methods'],
  ['Define success', 'Learning workflow', 'Design the dataset'],
  ['Record a take', 'Rerun timeline', 'Read a real grasp', 'Select 50 takes', 'Export to USB'],
  ['How ACT learns', 'At the 4090', 'Training progress', 'Verify the model', 'Back at the bench', 'Supervised trial']
];
// A node is an illustration key, a concise name, and the relationship to the next step.
const diagrams = [
  [
    ['How one joint moves', ['vision','Sense','Camera and encoders'],['laptop','Decide','Choose a target'],['board','Send','Controller board'],['motor','Move','Servo turns a link']],
    ['Where the SDK runs', ['usb','USB drive','Keep the SDK here'],['laptop','Local computer','Load Python into cache'],['plug','USB cables','Trace both boards']],
    ['One motor at a time', ['motor','Read the label','Check the gear ratio'],['board','Connect one servo','With your tutor'],['laptop','Assign its ID','Follow the prompt'],['motor','Label the case','Role and joint number']],
    ['Two arms, different ends', ['motor','Base and shoulder','Joints 1 and 2'],['state','Elbow and wrist','Joints 3, 4 and 5'],['pair','Two different ends','Joint 6 on each arm']],
    ['Two independent checks', ['motor','Encoder','Read the position'],['state','Reference pose','Map the joint range'],['vision','Camera','Verify the field of view']]
  ],
  [
    ['Before the first movement', ['stop','Locate the stop','Observer points it out'],['pair','Align both arms','Tutor checks the poses'],['evaluate','Check clearance','Only one operator']],
    ['Who gives the target?', ['demonstrate','Leader','The person moves it'],['laptop','Computer','Read six channels'],['board','Controller','Relay the target'],['state','Follower','Measure the response']],
    ['How a fixed path works', ['auto0','Mark pose A','Press P'],['learn27','Mark pose B','Move a little, press P'],['folder','Save the list','Exit practice with Q'],['state','Advance one point','With approval, press N']],
    ['Who chooses when to close?', ['tele0','Human','Moves the leader'],['auto0','Program','Reads the next point'],['predict','Learned policy','Uses a fresh image']]
  ],
  [
    ['What counts as success?', ['action','Grasp','Close around the cube'],['predict','Lift','Cube leaves the table'],['deploy','Release','Cube enters the bin'],['evaluate','Verify','Cube stays inside']],
    ['The five stages', ['demonstrate','Demonstrate','A human chooses'],['collect','Collect','Record examples'],['network','Train','Fit the policy'],['deploy','Deploy','Act on a new scene'],['evaluate','Evaluate','Count all attempts']],
    ['Design your own test', ['vision','Choose starts','Where is the cube?'],['demonstrate','Vary technique','Who demonstrates?'],['collect','Select examples','Keep exactly 50'],['evaluate','Predict a failure','What might change?']]
  ],
  [
    ['One demonstration', ['vision','Image','What the robot sees'],['state','State','What the arm measures'],['action','Action','What the controller sends'],['time','Time','When each was recorded']],
    ['Inspect the same instant', ['folder','Saved take','Select its number'],['time','Timeline','Pause at closure'],['state','Feedback','Read the opening'],['vision','Image','Check the cube']],
    ['A decision needs evidence', ['action','Command','Close the gripper'],['state','Feedback','How far did it close?'],['vision','Outcome','Did the cube move?']],
    ['Selection never deletes a take', ['collect','All recordings','Every completed take'],['folder','Review','Choose M on resume'],['evaluate','Selected takes','50 distinct numbers']],
    ['From takes to a training set', ['collect','Raw files','Images and signals'],['folder','LeRobot export','Video, data and metadata'],['verified','Manifest','Checksums for the files'],['usb','Eject safely','Keep the whole folder']]
  ],
  [
    ['Inside one update', ['observe','Observe','Image and joint state'],['predict','Predict','30 future targets'],['compare','Compare','Error against the demo'],['improve','Improve','Update the weights']],
    ['What travels on the drive?', ['usb','Take the data','50 selected examples'],['verified','Local SSD','Check and stage files'],['gpu','RTX 4090','Train your ACT model'],['usb','Bring it back','Weights and settings']],
    ['Two limits, one run', ['collect','Batch of 8','Examples per update'],['chip','Update','Up to 20,000 steps'],['time','Time limit','Or 50 minutes, if earlier'],['verified','Save','Report actual updates']],
    ['How a result becomes current', ['gpu','Save on SSD','Preserve a local result'],['usb','Copy to USB','Return to original drive'],['verified','Check the copy','Read it back on CPU'],['folder','Mark it ready','Write current.json']],
    ['Live prediction without movement', ['observe','Observe','New frame and pose'],['network','ACT','Load your own weights'],['predict','Predict','Inspect six targets'],['stop','Stop here','No motion command']],
    ['From prediction to feedback', ['observe','Sense','Read the current scene'],['network','Predict','A chunk of 30 targets'],['state','Act','Send the first 10'],['vision','Observe again','Use new measurements']]
  ]
];
const extraVisuals = [
  ['Calibrating one joint',['motor','Raw count','Encoder reading'],['state','Reference','Subtract the offset'],['evaluate','Joint angle','Check the measured pose']],
  ['Tracking a target',['demonstrate','Request','Leader position'],['board','Limit','Bound the change'],['state','Measure','Read actual motion']],
  ['Spending a 50-take budget',['vision','Starting positions','Choose coverage'],['time','Repetitions','Check consistency'],['collect','Dataset','50 demonstrations']],
  ['Measurement and timing',['time','Clock','Record host times'],['collect','Samples','Compare frame intervals'],['evaluate','Inspect','Look for gaps']],
  ['Changing the horizon',['observe','One observation','Image and state'],['network','One prediction','A sequence of targets'],['time','Time span','Count divided by rate']]
];
const topics = {
  usb:[0,0], laptop:[1,0], motor:[2,0], board:[0,1], chip:[1,1],
  folder:[2,1], plug:[0,2], verified:[1,2], stop:[2,2]
};
const poses = {wave:[0,0], explain:[1,0], pause:[0,1], cheer:[1,1]};
const checkpoints = [
  ['The computer needs more than a video. Which signal tells you how far the fingers actually moved?', 'Read the USB label out loud. Those are the files your team will carry to the GPU station.', 'Do the two motor cases look identical? Check the gear labels before deciding where each one belongs.', '', 'Look at the tips of the fingers. Can you see them at both the pickup point and the container?'],
  ['Show your teammate how to stop the station before anyone touches the leader.', 'Move one joint slowly. Which trace changes first?', 'A stored point remembers a pose. What happens if you move the cube between attempts?', 'Try covering the input column with your hand. Which method would still follow exactly the same targets?'],
  ['If the cube bounces out, would your rule count it? Agree before you see a result.', 'Hide the next human action. What can ACT still see?', 'There is no prescribed split. Make a prediction now so your team can test it later.'],
  ['Finish the take before resetting the object. A reset is a different task.', 'Follow the cube for a moment after the closing command. A narrow opening can still be an empty grasp.', 'The gripper reading alone cannot tell you the grip force.', 'The highest file number can exceed 49. Count your selected examples.', 'Wait until the terminal returns. Eject the drive in the file manager before taking it to the 4090.'],
  ['Which part of this loop needs the human answer during training?', 'The SSD handles training. Leave the USB connected so the program can return the result.', 'Watch the step count as well as the clock. Faster computers can complete more updates in the same interval.', 'Bring back the entire folder. The model also needs its scaling rules.', 'The no-send check stops before motion. Take time to compare the live pose and the first proposal.', 'Let the observer score the cube after release. Reaching the end of the program proves very little on its own.']
];
