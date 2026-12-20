(function () {
  'use strict';

  window.C7 = window.C7 || {};

  window.C7.Glossary = [
    {
      id: 'gdl',
      term: 'Graduated Driver Licensing (GDL)',
      def: 'Alberta\'s multi-stage licensing program that gives new drivers experience under lower-risk conditions before earning a full Class 5 licence.',
      example: 'With a Class 7 Learner\'s licence, you must hold it for at least 1 year and always drive with a qualified supervisor.'
    },
    {
      id: 'demerit_points',
      term: 'Demerit Points',
      def: 'Penalty points added to your driving record after a conviction for certain traffic offences. Accumulating too many leads to a licence suspension.',
      example: 'A GDL driver is suspended at 8 demerit points within 2 years, compared to 15 points for a full-licence driver.'
    },
    {
      id: 'bac',
      term: 'Blood Alcohol Concentration (BAC)',
      def: 'The amount of alcohol in your bloodstream, measured in milligrams of alcohol per 100 millilitres of blood.',
      example: 'GDL drivers must maintain a 0.00 BAC at all times—even a single drink can trigger a suspension.'
    },
    {
      id: 'zero_tolerance',
      term: 'Zero Alcohol & Drug Tolerance',
      def: 'The strict rule requiring all GDL drivers (Class 7 and Class 5 GDL) to have zero alcohol, cannabis, or illegal drugs in their system when driving.',
      example: 'Violating zero tolerance as a GDL driver results in an immediate 30-day licence suspension and a 7-day vehicle seizure.'
    },
    {
      id: 'right_of_way',
      term: 'Right-of-Way',
      def: 'The legal rule determining which road user proceeds first when paths cross. Right-of-way is given, never taken by force.',
      example: 'At an uncontrolled intersection, you must yield the right-of-way to a vehicle approaching from your right.'
    },
    {
      id: 'uncontrolled_intersection',
      term: 'Uncontrolled Intersection',
      def: 'An intersection with no traffic lights, stop signs, or yield signs controlling any direction.',
      example: 'Slow down, scan both ways, and yield to any vehicle on your right or already in the intersection.'
    },
    {
      id: 't_intersection',
      term: 'T-Intersection',
      def: 'A three-way intersection where one road ends and meets a continuous through road.',
      example: 'At an uncontrolled T-intersection, traffic on the terminating road must yield to traffic on the through road.'
    },
    {
      id: 'courtesy_corner',
      term: 'Four-Way Stop Tie-Breaker',
      def: 'At an all-way stop, the first vehicle to come to a complete stop goes first. If two arrive at the same time, the vehicle on the right goes first.',
      example: 'If you and a driver to your right stop at the exact same moment, let them proceed first.'
    },
    {
      id: 'following_distance',
      term: 'Two-Second / Four-Second Rule',
      def: 'A time-based method for keeping a safe gap behind the vehicle ahead: at least 2 seconds in ideal dry conditions, and 4 or more seconds in poor weather, darkness, or heavy traffic.',
      example: 'Pick a fixed sign ahead; when the car in front passes it, count "one-thousand-one, one-thousand-two" before your front bumper reaches it.'
    },
    {
      id: 'shoulder_check',
      term: 'Shoulder Check',
      def: 'A quick glance over your shoulder through the side window in the direction you plan to turn or change lanes to check your blind spot.',
      example: 'Always signal, check mirrors, and do a shoulder check before pulling away from a curb or changing lanes.'
    },
    {
      id: 'blind_spot',
      term: 'Blind Spot',
      def: 'Areas around your vehicle that cannot be seen in your inside or side mirrors.',
      example: 'Large commercial trucks have huge blind spots directly behind them and along both sides.'
    },
    {
      id: 'zipper_merge',
      term: 'Zipper Merge',
      def: 'Using both lanes up to the lane-closure point in congested traffic, then taking turns merging alternately like zipper teeth.',
      example: 'In slow traffic before a construction lane drop, stay in your lane until the merge point and alternate one-for-one.'
    },
    {
      id: 'weave_zone',
      term: 'Weave Zone',
      def: 'A highway section where an on-ramp and an off-ramp share the same auxiliary lane, requiring entering and exiting drivers to cross paths.',
      example: 'Adjust speed early and signal clearly in a weave zone so entering and exiting traffic can trade places safely.'
    },
    {
      id: 'solid_line',
      term: 'Solid Lane Line',
      def: 'A continuous painted line indicating that crossing or lane changing is prohibited (or discouraged for white edge/lane lines).',
      example: 'A solid yellow line on your side of the centre line means you must not pass.'
    },
    {
      id: 'broken_line',
      term: 'Broken Lane Line',
      def: 'A dashed painted line indicating that lane changes or passing are permitted when safe and clear.',
      example: 'A broken yellow centre line lets you pass slower traffic if oncoming lanes are clear.'
    },
    {
      id: 'two_way_left_turn',
      term: 'Two-Way Left-Turn Lane',
      def: 'A shared centre lane marked with solid and broken yellow lines on both sides, used by traffic in either direction only to prepare for a left turn.',
      example: 'Never use a two-way left-turn lane to pass another vehicle or drive for long distances.'
    },
    {
      id: 'school_zone',
      term: 'School Zone',
      def: 'A marked area near a school with a 30 km/h speed limit on school days during posted hours (default 8:00–9:30 a.m., 11:30 a.m.–1:30 p.m., and 3:00–4:30 p.m. unless posted otherwise).',
      example: 'Passing another vehicle is prohibited inside an active school zone.'
    },
    {
      id: 'playground_zone',
      term: 'Playground Zone',
      def: 'A marked area near a playground with a 30 km/h speed limit every day of the year from 8:30 a.m. until 1 hour after sunset.',
      example: 'Even on Sundays or summer holidays, you must slow to 30 km/h in a playground zone.'
    },
    {
      id: 'construction_zone',
      term: 'Construction Zone',
      def: 'An orange-signed roadwork area with reduced speed limits where speeding fines double whenever workers are present.',
      example: 'Slow down to the posted orange construction speed limit as soon as you pass the sign.'
    },
    {
      id: 'stale_green',
      term: 'Stale Green Light',
      def: 'A green traffic light that has been green for a long time and could turn yellow at any moment.',
      example: 'Cover the brake and check your point of no return when approaching a stale green light.'
    },
    {
      id: 'point_of_no_return',
      term: 'Point of No Return',
      def: 'The spot on the road beyond which you cannot safely stop before entering the intersection if the light turns yellow.',
      example: 'If the light turns yellow before your point of no return, you must stop smoothly.'
    },
    {
      id: 'hydroplaning',
      term: 'Hydroplaning',
      def: 'Loss of steering and braking control when your tires ride on a thin film of water instead of gripping the pavement.',
      example: 'If you feel the steering go light in heavy rain, ease off the accelerator and avoid sudden braking or steering.'
    },
    {
      id: 'black_ice',
      term: 'Black Ice',
      def: 'A nearly invisible, glassy layer of ice on dark pavement, common on bridges, overpasses, and shaded areas near freezing temperatures.',
      example: 'Bridges freeze before regular road surfaces because cold air circulates both above and below the deck.'
    },
    {
      id: 'abs',
      term: 'Anti-Lock Braking System (ABS)',
      def: 'A safety system that prevents wheels from locking up during hard braking, allowing you to keep steering control.',
      example: 'With ABS, apply firm, continuous pressure to the brake pedal—do not pump the brakes.'
    },
    {
      id: 'skid_steering',
      term: 'Steering Into a Skid',
      def: 'Looking where you want to go and smoothly steering the front wheels in the direction the rear of the vehicle is sliding.',
      example: 'If the rear slides right on ice, ease off the gas and steer gently to the right while looking down your intended path.'
    },
    {
      id: 'overdriving_headlights',
      term: 'Overdriving Your Headlights',
      def: 'Driving so fast at night that your stopping distance is longer than the distance illuminated by your headlights.',
      example: 'On unlit rural roads at night, reduce speed so you can stop within the area your headlights light up.'
    },
    {
      id: 'median',
      term: 'Divided Highway Median',
      def: 'A physical barrier, raised strip, or grassy space separating opposing lanes of traffic on a divided highway.',
      example: 'On a highway divided by a median, oncoming traffic does not have to stop for a school bus with flashing red lights on the opposite side.'
    },
    {
      id: 'move_over_law',
      term: 'Emergency Vehicle 60 km/h Rule',
      def: 'Alberta law requiring drivers in the lane closest to a stopped emergency vehicle, tow truck, or highway maintenance vehicle with flashing lights to slow to 60 km/h (or the posted limit if lower) and move over if safe.',
      example: 'When passing a tow truck with amber flashing lights in the adjacent lane on a 100 km/h highway, slow to 60 km/h or move a lane left.'
    },
    {
      id: 'parallel_parking',
      term: 'Parallel Parking',
      def: 'Parking your vehicle in line with the curb between two other vehicles, within 50 cm of the curb in Alberta.',
      example: 'Signal, pull beside the front car, reverse at a 45-degree angle, then straighten out parallel within 50 cm of the curb.'
    }
  ];

  window.C7.CheatSheet = [
    {
      topicId: 'signs',
      title: '1. Traffic Signs & Signals',
      rows: [
        { label: 'Octagon (8 sides, red)', value: 'STOP', note: 'Always means come to a complete stop.' },
        { label: 'Inverted Triangle (red/white)', value: 'YIELD', note: 'Slow down, give right-of-way, stop if needed.' },
        { label: 'Diamond (yellow)', value: 'Warning', note: 'Hazards ahead (curves, merges, slippery road, deer).' },
        { label: 'Pentagon (fluorescent yellow-green)', value: 'School Zone / Crosswalk', note: 'Watch for children; 30 km/h during school hours.' },
        { label: 'Orange Diamond / Rectangle', value: 'Construction', note: 'Road work ahead; fines double if workers present.' },
        { label: 'White Rectangle / Square', value: 'Regulatory', note: 'Laws you must obey (speed limits, turn bans, parking).' },
        { label: 'White X (Crossbuck)', value: 'Railway Crossing', note: 'Yield to trains; stop 5 m–15 m from nearest rail if needed.' },
        { label: 'Flashing Green Arrow', value: 'Protected Turn', note: 'Turn in arrow direction; oncoming traffic is stopped.' },
        { label: 'Flashing Red Light', value: 'Treat as Stop Sign', note: 'Complete stop, yield, then proceed when safe.' },
        { label: 'Flashing Amber (Yellow)', value: 'Proceed with Caution', note: 'Slow down and watch for hazards or pedestrians.' }
      ]
    },
    {
      topicId: 'speed',
      title: '2. Speed Limits & Zones',
      rows: [
        { label: 'Unposted Urban Street', value: '50 km/h', note: 'Cities, towns, and villages unless posted otherwise.' },
        { label: 'Primary Rural Highway (unposted)', value: '100 km/h', note: 'Divided/undivided primary provincial highways.' },
        { label: 'Secondary / Gravel Rural Road', value: '80 km/h', note: 'Unless a different speed limit is posted.' },
        { label: 'School Zone', value: '30 km/h', note: 'School days: 8:00–9:30 a.m., 11:30 a.m.–1:30 p.m., 3:00–4:30 p.m. (unless posted).' },
        { label: 'Playground Zone', value: '30 km/h', note: 'Every day, 8:30 a.m. until 1 hour after sunset.' },
        { label: 'Passing Stopped Emergency / Tow', value: '60 km/h (or lower)', note: 'In the adjacent lane when lights are flashing; move over if safe.' },
        { label: 'Construction Zone', value: 'Fines Double', note: 'Double fines apply whenever workers are present.' },
        { label: 'Alleys / Back Lanes', value: '15–20 km/h (or posted)', note: 'Drive slowly and watch for pedestrians and backing vehicles.' }
      ]
    },
    {
      topicId: 'row',
      title: '3. Right-of-Way Rules',
      rows: [
        { label: '4-Way / All-Way Stop', value: 'First in, first out', note: 'If tied, vehicle on the RIGHT goes first.' },
        { label: 'Uncontrolled Intersection', value: 'Yield to RIGHT', note: 'Slow down, scan, and yield to vehicles on your right.' },
        { label: 'Uncontrolled T-Intersection', value: 'Ending road yields', note: 'Traffic on the terminating road yields to the through road.' },
        { label: 'Left Turn on Green', value: 'Yield to oncoming', note: 'Also yield to pedestrians in the crosswalk.' },
        { label: 'Right Turn on Red', value: 'Stop first, then yield', note: 'Allowed unless a sign prohibits it.' },
        { label: 'School Bus (Flashing Reds)', value: 'Stop >= 20 m away', note: 'Both directions on undivided road; only behind on divided highway with median.' },
        { label: 'Responding Emergency Vehicle', value: 'Pull right & stop', note: 'Stay at least 150 m behind when following.' },
        { label: 'Roundabout', value: 'Yield to inside traffic', note: 'Enter counter-clockwise; signal RIGHT before exiting.' }
      ]
    },
    {
      topicId: 'lanes',
      title: '4. Lanes, Turns & Signals',
      rows: [
        { label: 'Signal Distance (Urban)', value: '>= 30 m before', note: 'Signal well before turning or changing lanes.' },
        { label: 'Signal Distance (Rural Highway)', value: '>= 150 m before', note: 'Higher speeds require earlier warning.' },
        { label: 'Lane Change Sequence', value: 'Mirror -> Signal -> Shoulder Check -> Move', note: 'Never skip the blind-spot shoulder check.' },
        { label: 'Solid Yellow Line (your side)', value: 'No passing', note: 'Do not cross to overtake.' },
        { label: 'Broken Yellow Line', value: 'Pass when clear', note: 'Only when oncoming lane is clear and safe.' },
        { label: 'Two-Way Left-Turn Lane', value: 'Left turns only', note: 'Never use for passing or travel.' },
        { label: 'Left Turn Destination Lane', value: 'Nearest legal lane', note: 'Turn from left-most lane into left-most lane.' },
        { label: 'Zipper Merge', value: 'Alternate 1-for-1', note: 'Use both lanes to the merge point in heavy traffic.' }
      ]
    },
    {
      topicId: 'parking',
      title: '5. Parking & Stopping',
      rows: [
        { label: 'Fire Hydrant', value: '5 m (min)', note: 'Keep at least 5 metres clear on either side.' },
        { label: 'Crosswalk / Intersection / Stop or Yield', value: '5 m (min)', note: 'Measured from crosswalk, corner, or sign.' },
        { label: 'Driveway / Alley / Garage', value: '1.5 m (min)', note: 'Do not block access.' },
        { label: 'Railway Crossing', value: '15 m (min)', note: 'From the nearest rail when parking.' },
        { label: 'Parallel Parking Distance', value: '<= 50 cm from curb', note: 'Wheels parallel and within 50 cm of the curb.' },
        { label: 'Uphill WITH Curb', value: 'Wheels LEFT (away)', note: 'If car rolls back, back of front tire catches curb.' },
        { label: 'Downhill WITH Curb', value: 'Wheels RIGHT (toward)', note: 'Front tire rests against the curb.' },
        { label: 'Uphill or Downhill NO Curb', value: 'Wheels RIGHT (shoulder)', note: 'Vehicle rolls away from traffic if brakes fail.' }
      ]
    },
    {
      topicId: 'gdl',
      title: '6. Class 7 & GDL Rules',
      rows: [
        { label: 'Minimum Age for Class 7', value: '14 years', note: 'Parental/guardian consent required if under 18.' },
        { label: 'Minimum Hold Period', value: '1 year (12 months)', note: 'Before taking the Class 5 road test.' },
        { label: 'Knowledge Test Fee & Retake', value: '$5 + up to $12.60 fee', note: 'Max 1 attempt per day after a fail; 25/30 to pass.' },
        { label: 'Supervisor Requirement', value: '18+ full Class 5 (non-GDL)', note: 'Must sit in the front passenger seat beside you.' },
        { label: 'Nighttime Curfew (Class 7)', value: 'Midnight to 5:00 a.m.', note: 'No driving during these hours, even with a supervisor.' },
        { label: 'Alcohol / Drug Limit (GDL)', value: '0.00 BAC (Zero)', note: 'Violation = 30-day suspension + 7-day vehicle seizure.' },
        { label: 'Passenger Limit', value: '1 per working seatbelt', note: 'Never carry more passengers than seatbelts.' },
        { label: 'Demerit Suspension (GDL)', value: '8 demerits (in 2 years)', note: 'Full non-GDL Class 5 licence suspends at 15 demerits.' }
      ]
    },
    {
      topicId: 'safety',
      title: '7. Safety, Distraction & Equipment',
      rows: [
        { label: 'Distracted Driving Penalty', value: '~$390 fine + 3 demerits', note: 'Includes handheld phones, texting, grooming, reading.' },
        { label: 'Ideal Following Distance', value: '2 seconds (dry)', note: 'Increase to 4+ seconds in rain, snow, fog, or night.' },
        { label: 'Headlights Required', value: 'Sunset+30m to Sunrise-30m', note: 'Or whenever visibility is less than 150 m.' },
        { label: 'Dim High Beams', value: '300 m oncoming / 150 m following', note: 'Switch to low beams to avoid blinding others.' },
        { label: 'Airbag Safe Distance', value: '25 cm (10 in)', note: 'Keep chest at least 25 cm from steering wheel centre.' },
        { label: 'Seatbelt Responsibility', value: 'All occupants', note: 'Driver is responsible for passengers under age 16.' }
      ]
    },
    {
      topicId: 'sharing',
      title: '8. Sharing the Road',
      rows: [
        { label: 'Passing Cyclists', value: '1 m (<=60 km/h) / 1.5 m (>60)', note: 'Give full lane or wide clearance.' },
        { label: 'Pedestrians at Crosswalks', value: 'Must yield', note: 'Marked or unmarked; never pass a car stopped at one.' },
        { label: 'Motorcycles', value: 'Full lane width', note: 'Never share a lane; check blind spots twice.' },
        { label: 'Large Trucks (No-Zones)', value: 'Stay visible', note: 'If you cannot see the driver\'s mirrors, they cannot see you.' },
        { label: 'Slow-Moving Vehicle Sign', value: 'Orange triangle (<40 km/h)', note: 'Farm equipment/machinery; slow down early.' },
        { label: 'Following Emergency Vehicle', value: '>= 150 m behind', note: 'Never race behind an ambulance or fire truck.' }
      ]
    },
    {
      topicId: 'winter',
      title: '9. Winter & Adverse Conditions',
      rows: [
        { label: 'Winter Following Distance', value: '4+ seconds', note: 'Stopping distance on ice can be 4–10x longer.' },
        { label: 'First Surfaces to Freeze', value: 'Bridges & overpasses', note: 'Cold air hits both top and bottom of the deck.' },
        { label: 'Skid Recovery', value: 'Ease off gas + steer smoothly', note: 'Look where you want to go; steer into the skid.' },
        { label: 'ABS Braking on Ice', value: 'Firm, steady pressure', note: 'Never pump ABS brakes; feel the pedal pulse.' },
        { label: 'Cruise Control', value: 'OFF in wet/icy/snowy weather', note: 'Can cause sudden wheelspin and loss of control.' },
        { label: 'Pre-Trip Snow Clearing', value: 'All glass, lights & roof', note: 'Clearing only a peephole is illegal and dangerous.' }
      ]
    }
  ];
})();
