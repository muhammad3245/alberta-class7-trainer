(function () {
  'use strict';

  window.C7 = window.C7 || {};

  window.C7.TOPICS = [
    {
      id: 'signs',
      name: 'Traffic Signs & Signals',
      shortName: 'Signs',
      icon: '🛑',
      description: 'Road sign shapes, colours, regulatory signs, warning signs, and traffic light signals.'
    },
    {
      id: 'speed',
      name: 'Speed Limits & Zones',
      shortName: 'Speed',
      icon: '⚡',
      description: 'Urban, rural, school, playground, and construction zone speed rules.'
    },
    {
      id: 'row',
      name: 'Right-of-Way Rules',
      shortName: 'Right-of-Way',
      icon: '🔀',
      description: 'Intersections, 4-way stops, roundabouts, school buses, and emergency vehicles.'
    },
    {
      id: 'lanes',
      name: 'Lanes, Turns & Signals',
      shortName: 'Lanes',
      icon: '🛣️',
      description: 'Lane markings, signalling distances, turns, merging, and passing rules.'
    },
    {
      id: 'parking',
      name: 'Parking & Stopping',
      shortName: 'Parking',
      icon: '🅿️',
      description: 'Clearance distances, hill parking wheel direction, and parallel parking.'
    },
    {
      id: 'gdl',
      name: 'Class 7 & GDL Rules',
      shortName: 'GDL',
      icon: '🪪',
      description: 'Graduated Driver Licensing rules, curfew, zero tolerance, supervisors, and demerits.'
    },
    {
      id: 'safety',
      name: 'Safety & Distraction',
      shortName: 'Safety',
      icon: '🦺',
      description: 'Seatbelts, distracted driving, following distance, headlights, and impaired driving.'
    },
    {
      id: 'sharing',
      name: 'Sharing the Road',
      shortName: 'Sharing',
      icon: '🚲',
      description: 'Pedestrians, cyclists, motorcycles, large trucks, and slow-moving vehicles.'
    },
    {
      id: 'winter',
      name: 'Winter & Adverse Conditions',
      shortName: 'Winter',
      icon: '❄️',
      description: 'Black ice, skid recovery, ABS braking, hydroplaning, and winter driving prep.'
    }
  ];

  window.C7.Questions = [
    // =========================================================
    // 1. SIGNS & SIGNALS (32 questions)
    // =========================================================
    {
      id: 'signs_01',
      topic: 'signs',
      difficulty: 1,
      sign: 'stop',
      q: 'What does an eight-sided (octagon) red traffic sign always mean?',
      options: [
        'Slow down and yield if traffic is approaching',
        'Come to a complete stop',
        'Do not enter this roadway',
        'Stop only if pedestrians are waiting'
      ],
      answer: 1,
      explanation: 'An octagon (eight-sided) red sign always means STOP. You must bring your vehicle to a complete stop before the stop line, crosswalk, or intersection.',
      simple: 'Octagon = always come to a full stop.',
      mnemonic: '8 sides = STOP in all 8 directions.'
    },
    {
      id: 'signs_02',
      topic: 'signs',
      difficulty: 1,
      sign: 'yield',
      q: 'What must you do when you see this inverted red-and-white triangle sign?',
      options: [
        'Come to a complete stop every time',
        'Speed up to blend into traffic',
        'Slow down, yield right-of-way, and stop if necessary',
        'Maintain speed; other traffic must let you in'
      ],
      answer: 2,
      explanation: 'A Yield sign means you must slow down, check for traffic and pedestrians, and give them the right-of-way. You must stop if it is not safe to proceed.',
      simple: 'Yield means let others go first and stop if needed.',
      trapFeedback: {
        0: 'You only have to stop at a Yield sign if traffic or pedestrians make it unsafe to go.'
      },
      terms: ['right_of_way']
    },
    {
      id: 'signs_03',
      topic: 'signs',
      difficulty: 1,
      sign: 'do_not_enter',
      q: 'What does this red circle with a horizontal white bar mean?',
      options: [
        'No parking at any time',
        'Road closed for construction ahead',
        'Do not enter',
        'One-way street ahead; turn right'
      ],
      answer: 2,
      explanation: 'A red circle with a horizontal white bar across the middle means Do Not Enter. You are facing wrong-way traffic or a restricted ramp.',
      simple: 'Red circle with white bar = Do Not Enter.',
      mnemonic: 'A white gate bar across a red circle blocks you from entering.'
    },
    {
      id: 'signs_04',
      topic: 'signs',
      difficulty: 1,
      sign: 'no_u_turn',
      q: 'What does this sign prohibit?',
      options: [
        'Making a left turn',
        'Making a U-turn',
        'Passing on a curve',
        'Turning around in a cul-de-sac only'
      ],
      answer: 1,
      explanation: 'A red circle with a diagonal slash over a U-shaped arrow means No U-turn is permitted at this location.',
      simple: 'Red slash over a U-arrow = no U-turns allowed.'
    },
    {
      id: 'signs_05',
      topic: 'signs',
      difficulty: 2,
      sign: 'no_parking',
      q: 'What is the difference between a No Parking sign (shown) and a No Stopping sign?',
      options: [
        'No Parking allows brief stops to load or unload passengers; No Stopping forbids stopping at all',
        'No Parking forbids stopping even for a red light',
        'No Stopping allows 5-minute stops if you stay in the car',
        'They mean the exact same thing in Alberta'
      ],
      answer: 0,
      explanation: 'Under a No Parking sign (P with red slash), you may stop briefly to load or unload passengers or goods while attending the vehicle. Under No Stopping, you may not stop at all unless obeying traffic control.',
      simple: 'No Parking = quick drop-off OK; No Stopping = do not stop at all.',
      mnemonic: 'S in Stopping = Strictest: zero stopping.',
      trapFeedback: {
        3: 'No Stopping is stricter than No Parking—you cannot even stop to drop someone off.'
      }
    },
    {
      id: 'signs_06',
      topic: 'signs',
      difficulty: 2,
      sign: 'no_stopping',
      q: 'When you see this octagon-inside-circle No Stopping sign, what are you prohibited from doing?',
      options: [
        'Parking overnight only',
        'Stopping your vehicle at the curb, even briefly to pick up a passenger',
        'Driving slower than the speed limit',
        'Making a right turn'
      ],
      answer: 1,
      explanation: 'A No Stopping sign means you cannot stop your vehicle in that area at all—not even for a few seconds to pick up or drop off passengers—unless directed by a traffic control device or officer.',
      simple: 'No Stopping means keep moving; no quick drop-offs.',
      mnemonic: 'Stop symbol inside a red slash = zero stopping.'
    },
    {
      id: 'signs_07',
      topic: 'signs',
      difficulty: 1,
      sign: 'school_zone',
      q: 'What does a fluorescent yellow-green pentagon (five-sided) sign indicate?',
      options: [
        'Playground zone ahead',
        'School zone or school crosswalk',
        'Construction zone ahead',
        'Hospital zone'
      ],
      answer: 1,
      explanation: 'A five-sided pentagon sign indicates a School Zone or School Crosswalk. Slow down and watch closely for children.',
      simple: 'Pentagon (house shape) = School zone or crosswalk.',
      mnemonic: '5-sided pentagon looks like a little schoolhouse.',
      trapFeedback: {
        0: 'Playground zones use a diamond-shaped warning sign, while school zones use a 5-sided pentagon.'
      },
      terms: ['school_zone']
    },
    {
      id: 'signs_08',
      topic: 'signs',
      difficulty: 2,
      sign: 'playground_zone',
      q: 'When you see this diamond-shaped Playground Zone sign, what speed rule applies?',
      options: [
        '30 km/h on school days only',
        '40 km/h from 8:00 a.m. to 5:00 p.m.',
        '30 km/h every day from 8:30 a.m. until 1 hour after sunset',
        '50 km/h unless children are visible'
      ],
      answer: 2,
      explanation: 'Playground zones in Alberta have a 30 km/h maximum speed limit every day of the year from 8:30 a.m. until 1 hour after sunset.',
      simple: 'Playground zone = 30 km/h every day, 8:30 a.m. to 1 hr after sunset.',
      mnemonic: 'Playgrounds stay open every day; School is only on school days.',
      trapFeedback: {
        0: 'That applies to school zones, not playground zones.'
      },
      terms: ['playground_zone']
    },
    {
      id: 'signs_09',
      topic: 'signs',
      difficulty: 1,
      sign: 'railway_crossbuck',
      q: 'What does this white X-shaped crossbuck sign warn you of?',
      options: [
        'A four-way intersection ahead',
        'A hospital emergency entrance',
        'A railway crossing',
        'A closed highway ahead'
      ],
      answer: 2,
      explanation: 'A white X-shaped crossbuck sign marks a railway crossing. Always look both ways, listen for trains, and yield to any approaching train.',
      simple: 'White X crossbuck = railway crossing ahead.'
    },
    {
      id: 'signs_10',
      topic: 'signs',
      difficulty: 1,
      sign: 'traffic_signal_ahead',
      q: 'What does this yellow diamond sign with a vertical traffic light symbol mean?',
      options: [
        'Traffic lights are out of order',
        'Traffic signals ahead',
        'Pedestrian-activated light only',
        'Right turn on red is prohibited'
      ],
      answer: 1,
      explanation: 'This warning sign alerts you that there is a traffic signal intersection ahead—prepare to slow down or stop if the light changes.',
      simple: 'Yellow diamond with traffic light = traffic lights ahead.'
    },
    {
      id: 'signs_11',
      topic: 'signs',
      difficulty: 2,
      sign: 'merge',
      q: 'What does this yellow diamond sign with two arrows joining together mean?',
      options: [
        'Two-way traffic ahead',
        'Divided highway ends',
        'Merging traffic ahead',
        'Lane ends; turn left'
      ],
      answer: 2,
      explanation: 'The Merge warning sign shows two roadways joining into one. Both merging and through drivers share responsibility to blend smoothly and safely.',
      simple: 'Joining arrows = two lanes merging into one.'
    },
    {
      id: 'signs_12',
      topic: 'signs',
      difficulty: 1,
      sign: 'two_way_traffic',
      q: 'What does this yellow diamond sign with one arrow pointing up and one pointing down warn you about?',
      options: [
        'Passing is allowed in both directions',
        'Two-way traffic ahead',
        'Reversible lane ahead',
        'Steep hill up and down'
      ],
      answer: 1,
      explanation: 'This sign warns that you are leaving a one-way roadway and entering a two-way road with oncoming traffic.',
      simple: 'Up and down arrows = oncoming two-way traffic ahead.'
    },
    {
      id: 'signs_13',
      topic: 'signs',
      difficulty: 2,
      sign: 'divided_highway_begins',
      q: 'What does this yellow diamond sign show?',
      options: [
        'Divided highway ends ahead',
        'Divided highway begins ahead',
        'Bump or dip in the road ahead',
        'Narrow bridge ahead'
      ],
      answer: 1,
      explanation: 'When the divider island appears at the bottom of the sign and traffic splits around it, a divided highway begins ahead. Keep to the right of the median.',
      simple: 'Island at the bottom = divided highway begins.',
      mnemonic: 'Top = where you are going. Wide split at the bottom = you are entering a divided road.',
      trapFeedback: {
        0: 'Look at the island shape: when it is at the bottom, the divided highway begins; when at the top, it ends.'
      },
      terms: ['median']
    },
    {
      id: 'signs_14',
      topic: 'signs',
      difficulty: 2,
      sign: 'divided_highway_ends',
      q: 'What does this yellow diamond sign indicate?',
      options: [
        'Divided highway begins ahead',
        'Divided highway ends ahead',
        'Road narrows on the right only',
        'Obstruction in the right lane'
      ],
      answer: 1,
      explanation: 'When the divider island is at the top of the sign and lanes come back together below it, the divided highway is ending and two-way traffic without a median lies ahead.',
      simple: 'Island at the top = divided highway ends ahead.',
      mnemonic: 'Traffic leaves the island and joins into two-way traffic.',
      terms: ['median']
    },
    {
      id: 'signs_15',
      topic: 'signs',
      difficulty: 1,
      sign: 'slippery_road',
      q: 'What does this yellow diamond sign showing a car with squiggly tire tracks mean?',
      options: [
        'Winding road ahead',
        'Road is slippery when wet or icy',
        'Loose gravel ahead',
        'Steep downgrade ahead'
      ],
      answer: 1,
      explanation: 'This warning sign indicates the road surface ahead may be slippery when wet, icy, or covered in snow. Slow down and avoid sudden steering or braking.',
      simple: 'Car with wavy tracks = slippery road ahead.'
    },
    {
      id: 'signs_16',
      topic: 'signs',
      difficulty: 1,
      sign: 'pedestrian_crossing',
      q: 'What does this sign warn drivers to watch for?',
      options: [
        'School zone speed limit',
        'Pedestrian crosswalk ahead',
        'Hiking trail only',
        'Playground zone'
      ],
      answer: 1,
      explanation: 'A Pedestrian Crossing sign warns that pedestrians may be crossing the road ahead. Be prepared to yield and stop.',
      simple: 'Walking person sign = pedestrian crosswalk ahead.'
    },
    {
      id: 'signs_17',
      topic: 'signs',
      difficulty: 1,
      sign: { key: 'speed_limit', value: 50 },
      q: 'What does this white rectangular sign with "MAXIMUM 50" indicate?',
      options: [
        'Recommended speed in good weather',
        'Minimum speed allowed on this road',
        'Maximum legal speed in km/h under ideal conditions',
        'Speed limit only during rush hour'
      ],
      answer: 2,
      explanation: 'White rectangular signs are regulatory. "MAXIMUM 50" is the highest legal speed (50 km/h) allowed under ideal driving conditions.',
      simple: 'White MAXIMUM sign = legal top speed in ideal conditions.'
    },
    {
      id: 'signs_18',
      topic: 'signs',
      difficulty: 2,
      sign: { key: 'curve_advisory', speed: 40, value: 40 },
      q: 'How is this yellow "40 km/h" sign below a curve warning different from a white speed limit sign?',
      options: [
        'It is a legal maximum that triggers automatic speeding tickets',
        'It is an advisory speed recommended for safe handling through the curve',
        'It applies only to motorcycles',
        'It means the curve is 40 metres long'
      ],
      answer: 1,
      explanation: 'Yellow speed tabs under warning signs show the recommended advisory speed for the curve or exit ramp in good conditions. In rain or ice, you should go even slower.',
      simple: 'Yellow speed tab = safe recommended speed for the curve.',
      mnemonic: 'White = Law (regulatory). Yellow = Caution (advisory).',
      trapFeedback: {
        0: 'White signs state legal maximums; yellow signs give advisory safety speeds.'
      }
    },
    {
      id: 'signs_19',
      topic: 'signs',
      difficulty: 2,
      sign: 'chevrons',
      q: 'Where do you see yellow-and-black chevron signs like this?',
      options: [
        'At railway crossings',
        'Along sharp curves to show the direction and sharpness of the turn',
        'At highway rest stops',
        'To mark a bicycle lane'
      ],
      answer: 1,
      explanation: 'Chevron alignment signs are placed along the outside of sharp curves to guide drivers around the bend and highlight how sharply the road turns.',
      simple: 'Chevrons line the outside of sharp curves to guide your steering.'
    },
    {
      id: 'signs_20',
      topic: 'signs',
      difficulty: 1,
      sign: 'construction_zone',
      q: 'What colour are construction and maintenance zone signs in Alberta?',
      options: [
        'Bright blue',
        'Fluorescent green',
        'Orange',
        'Purple'
      ],
      answer: 2,
      explanation: 'Orange signs warn of road construction, maintenance, or detours ahead. Remember that speeding fines double in construction zones when workers are present.',
      simple: 'Orange signs = construction or road work ahead.',
      terms: ['construction_zone']
    },
    {
      id: 'signs_21',
      topic: 'signs',
      difficulty: 2,
      sign: 'keep_right',
      q: 'What does this white regulatory Keep Right sign instruct you to do?',
      options: [
        'Turn right at the next intersection',
        'Keep to the right of the traffic island, median, or obstruction',
        'Right lane must exit',
        'Slow traffic must pull onto the shoulder'
      ],
      answer: 1,
      explanation: 'A Keep Right sign is placed on medians, islands, or dividers to tell drivers to pass on the right side of the obstacle.',
      simple: 'Keep Right sign = drive to the right of the median or island.'
    },
    {
      id: 'signs_22',
      topic: 'signs',
      difficulty: 1,
      sign: 'one_way',
      q: 'What does this black-and-white One Way sign mean?',
      options: [
        'Dead-end street ahead',
        'Traffic flows only in the direction the arrow points',
        'No left turns permitted',
        'Passing lane ahead'
      ],
      answer: 1,
      explanation: 'A One Way sign means all traffic on that street travels strictly in the direction of the arrow.',
      simple: 'One Way = all vehicles must travel in the arrow direction.'
    },
    {
      id: 'signs_23',
      topic: 'signs',
      difficulty: 2,
      sign: 'roundabout',
      q: 'What does this yellow diamond sign with circling arrows warn you about?',
      options: [
        'U-turn permitted ahead',
        'Roundabout (traffic circle) ahead',
        'Winding mountain road',
        'Detour loop ahead'
      ],
      answer: 1,
      explanation: 'This warning sign alerts you that a roundabout is ahead. Slow down, yield to traffic already inside the circle, and travel counter-clockwise.',
      simple: 'Circling arrows = roundabout ahead.'
    },
    {
      id: 'signs_24',
      topic: 'signs',
      difficulty: 2,
      sign: 'school_bus_stop',
      q: 'What does a School Bus Stop Ahead warning sign tell you?',
      options: [
        'You must stop at the sign even if no bus is there',
        'A school bus may be stopped ahead out of immediate sight',
        'Only school buses may use this lane',
        'Speed limit drops to 20 km/h permanently'
      ],
      answer: 1,
      explanation: 'This sign warns that a school bus stop is located ahead, often around a curve or over a hill where you may not see the stopped bus until late. Be ready to stop.',
      simple: 'School Bus Stop Ahead = be ready to stop for a hidden bus.'
    },
    {
      id: 'signs_25',
      topic: 'signs',
      difficulty: 2,
      q: 'What does a flashing red traffic light mean?',
      options: [
        'Slow down and proceed with caution',
        'Treat it exactly like a Stop sign: come to a complete stop and yield',
        'Wait for the light to turn green',
        'Only left-turning traffic must stop'
      ],
      answer: 1,
      explanation: 'A flashing red traffic light has the same meaning as a Stop sign. Come to a full stop, yield to traffic and pedestrians, and go only when safe.',
      simple: 'Flashing red light = full stop, just like a Stop sign.'
    },
    {
      id: 'signs_26',
      topic: 'signs',
      difficulty: 2,
      q: 'What does a flashing amber (yellow) traffic light mean?',
      options: [
        'Stop completely before entering',
        'Proceed with caution and watch for hazards or pedestrians',
        'Speed up to clear the intersection',
        'Road is closed ahead'
      ],
      answer: 1,
      explanation: 'A flashing yellow/amber light warns you to slow down and proceed with caution through the intersection or crosswalk.',
      simple: 'Flashing yellow = slow down and proceed carefully.'
    },
    {
      id: 'signs_27',
      topic: 'signs',
      difficulty: 2,
      q: 'What does a solid green arrow at a traffic light mean?',
      options: [
        'Yield to oncoming traffic before turning',
        'You have a protected turn in the direction of the arrow',
        'You may go straight only',
        'Pedestrians have the right-of-way over your turn'
      ],
      answer: 1,
      explanation: 'A green arrow gives you a protected turn in the arrow direction while opposing traffic is held by a red light. Still scan for pedestrians or late vehicles.',
      simple: 'Green arrow = protected turn in that direction.'
    },
    {
      id: 'signs_28',
      topic: 'signs',
      difficulty: 3,
      q: 'You approach an intersection where all traffic lights are completely dark due to a power outage. What must you do?',
      options: [
        'Drive straight through if you are on the wider street',
        'Treat the intersection as an all-way (four-way) stop',
        'Flash your headlights and proceed without stopping',
        'Wait until police arrive to direct traffic'
      ],
      answer: 1,
      explanation: 'When traffic signals are not working due to a power outage or malfunction, Alberta law requires all drivers to treat the intersection as a four-way stop.',
      simple: 'Dead traffic lights = treat as a 4-way stop.',
      mnemonic: 'Dark lights = 4-way stop: stop, look, yield to first/right.',
      trapFeedback: {
        0: 'Wider streets do not get automatic priority when signals are out—everyone must stop.'
      },
      terms: ['courtesy_corner']
    },
    {
      id: 'signs_29',
      topic: 'signs',
      difficulty: 3,
      q: 'What does a green traffic light combined with a solid white "X" or downward green arrow over your lane mean?',
      options: [
        'The lane is reserved for buses only',
        'Downward green arrow = lane is open for your direction; red X = lane is closed to you',
        'You must exit at the next ramp',
        'Reversible lanes are closed to all traffic'
      ],
      answer: 1,
      explanation: 'On reversible-lane roadways, a downward green arrow means you may drive in that lane, a flashing yellow X warns you to vacate the lane, and a red X means you must not enter or remain in that lane.',
      simple: 'Green arrow = lane open; yellow X = leave lane; red X = closed.',
      mnemonic: 'Green goes, Yellow clears, Red blocks.'
    },
    {
      id: 'signs_30',
      topic: 'signs',
      difficulty: 2,
      q: 'What does a green square or rectangular highway guide sign usually tell you?',
      options: [
        'Park or recreational area nearby',
        'Destinations, distances, and highway exits',
        'Mandatory speed limits',
        'Construction detour'
      ],
      answer: 1,
      explanation: 'Green guide signs provide directional information—such as city names, highway numbers, distances, and exit ramps.',
      simple: 'Green guide signs = directions, exits, and distances.'
    },
    {
      id: 'signs_31',
      topic: 'signs',
      difficulty: 3,
      q: 'A pedestrian crosswalk has overhead flashing amber lights activated by a pedestrian. What must you do?',
      options: [
        'Slow down to 30 km/h and drive through if the pedestrian has not stepped off yet',
        'Stop and yield to pedestrians crossing or waiting to cross',
        'Honk to warn the pedestrian to wait',
        'Stop only if the pedestrian is in your half of the road'
      ],
      answer: 1,
      explanation: 'At a marked pedestrian crosswalk—especially with activated flashing lights—you must stop and yield to pedestrians crossing or clearly waiting to cross.',
      simple: 'Flashing crosswalk lights = stop and yield to pedestrians.',
      mnemonic: 'Flashing amber at a crosswalk = eyes on the curb and feet on the brake.'
    },
    {
      id: 'signs_32',
      topic: 'signs',
      difficulty: 3,
      q: 'What does a yellow "stale green" light—one that has been green for a long time—tell a prepared driver?',
      options: [
        'Speed up so you beat the yellow',
        'Cover the brake and judge your point of no return in case it turns yellow',
        'Stop immediately even if the light is still green',
        'Ignore it until it turns red'
      ],
      answer: 1,
      explanation: 'A stale green light may turn yellow at any moment. Ease off the gas, cover the brake, and check your point of no return so you can stop smoothly if it changes.',
      simple: 'Stale green = be ready to stop smoothly if it turns yellow.',
      mnemonic: 'Stale green? Cover the brake and pick your stop/go point.',
      terms: ['stale_green', 'point_of_no_return']
    },

    // =========================================================
    // 2. SPEED LIMITS & ZONES (26 questions)
    // =========================================================
    {
      id: 'speed_01',
      topic: 'speed',
      difficulty: 1,
      q: 'Unless otherwise posted, what is the default speed limit on an urban street in an Alberta city, town, or village?',
      options: [
        '30 km/h',
        '40 km/h',
        '50 km/h',
        '60 km/h'
      ],
      answer: 2,
      explanation: 'In Alberta, the default unposted speed limit inside urban areas (cities, towns, and villages) is 50 km/h unless a sign states otherwise.',
      simple: 'Unposted city/town street = 50 km/h.'
    },
    {
      id: 'speed_02',
      topic: 'speed',
      difficulty: 1,
      q: 'Unless otherwise posted, what is the maximum speed limit on a primary rural Alberta highway?',
      options: [
        '80 km/h',
        '90 km/h',
        '100 km/h',
        '110 km/h'
      ],
      answer: 2,
      explanation: 'The unposted default speed limit on a primary provincial rural highway in Alberta is 100 km/h (divided highways may be posted at 110 km/h).',
      simple: 'Unposted primary rural highway = 100 km/h.',
      trapFeedback: {
        0: '80 km/h is the default for secondary or gravel rural roads, not primary highways.',
        3: '110 km/h only applies where specifically posted on divided highways.'
      }
    },
    {
      id: 'speed_03',
      topic: 'speed',
      difficulty: 2,
      q: 'Unless otherwise posted, what is the maximum speed limit on a secondary or gravel rural road in Alberta?',
      options: [
        '60 km/h',
        '70 km/h',
        '80 km/h',
        '100 km/h'
      ],
      answer: 2,
      explanation: 'Secondary rural highways and unposted gravel roads outside urban areas have a default speed limit of 80 km/h unless posted otherwise.',
      simple: 'Unposted secondary or gravel rural road = 80 km/h.',
      mnemonic: '100 on Primary, 80 on Secondary/Gravel, 50 in Urban.'
    },
    {
      id: 'speed_04',
      topic: 'speed',
      difficulty: 1,
      q: 'What is the maximum speed limit in an active Alberta school zone?',
      options: [
        '20 km/h',
        '30 km/h',
        '40 km/h',
        '50 km/h'
      ],
      answer: 1,
      explanation: 'The speed limit in an active school zone in Alberta is 30 km/h unless a lower limit is posted.',
      simple: 'Active school zone = 30 km/h.',
      terms: ['school_zone']
    },
    {
      id: 'speed_05',
      topic: 'speed',
      difficulty: 2,
      q: 'Unless different hours are posted, when are Alberta school zone speed limits in effect?',
      options: [
        'Every day from 8:30 a.m. to 1 hour after sunset',
        'School days from 8:00–9:30 a.m., 11:30 a.m.–1:30 p.m., and 3:00–4:30 p.m.',
        '24 hours a day, 7 days a week',
        'Weekdays from 7:00 a.m. to 6:00 p.m.'
      ],
      answer: 1,
      explanation: 'Unless otherwise posted by local bylaw, Alberta school zones are active on school days during 8:00–9:30 a.m., 11:30 a.m.–1:30 p.m., and 3:00–4:30 p.m.',
      simple: 'School days: 8–9:30 a.m., 11:30–1:30 p.m., 3–4:30 p.m. (unless posted).',
      trapFeedback: {
        0: '8:30 a.m. to 1 hour after sunset every day is the playground-zone rule, not the school-zone rule.'
      },
      terms: ['school_zone']
    },
    {
      id: 'speed_06',
      topic: 'speed',
      difficulty: 2,
      q: 'When is a 30 km/h playground zone speed limit in effect in Alberta?',
      options: [
        'Only on school days during school hours',
        'Every day from 8:30 a.m. until 1 hour after sunset',
        'Only from May to September',
        'Weekends only'
      ],
      answer: 1,
      explanation: 'Playground zones are 30 km/h every day of the year—including weekends and holidays—from 8:30 a.m. until 1 hour after sunset.',
      simple: 'Playground zone = 30 km/h every day, 8:30 a.m. to 1 hr after sunset.',
      terms: ['playground_zone']
    },
    {
      id: 'speed_07',
      topic: 'speed',
      difficulty: 2,
      q: 'You are driving through an active 30 km/h school zone behind a very slow driver going 20 km/h. May you pass them?',
      options: [
        'Yes, if you stay under 30 km/h',
        'Yes, if there is a broken yellow line',
        'No, passing is prohibited in an active school or playground zone',
        'Yes, if you honk first'
      ],
      answer: 2,
      explanation: 'You must never pass another vehicle moving in the same direction inside an active school zone or playground zone.',
      simple: 'Never pass another vehicle in an active school or playground zone.',
      terms: ['school_zone', 'playground_zone']
    },
    {
      id: 'speed_08',
      topic: 'speed',
      difficulty: 1,
      q: 'What happens to speeding fines in an Alberta construction zone when workers are present?',
      options: [
        'They stay the same as regular roads',
        'They are reduced by half',
        'They double',
        'Only demerit points apply'
      ],
      answer: 2,
      explanation: 'Speeding fines in Alberta construction zones double whenever workers are present.',
      simple: 'Construction zone speeding fines double when workers are present.',
      terms: ['construction_zone']
    },
    {
      id: 'speed_09',
      topic: 'speed',
      difficulty: 2,
      q: 'You pass a construction zone speed limit sign of 50 km/h, but you do not see any workers yet. When must you be travelling at 50 km/h?',
      options: [
        'Only when you actually see a worker',
        'As soon as you pass the 50 km/h sign',
        '100 metres after the sign',
        'Only if a flagperson waves at you'
      ],
      answer: 1,
      explanation: 'A posted speed limit takes effect right at the sign. You must already be down to 50 km/h when you pass the construction speed limit sign.',
      simple: 'Speed limits take effect right at the sign—slow down before reaching it.',
      terms: ['construction_zone']
    },
    {
      id: 'speed_10',
      topic: 'speed',
      difficulty: 2,
      q: 'On a 100 km/h highway, you are in the lane right next to a stopped tow truck with its amber lights flashing. What speed must you slow to if you cannot safely move over a lane?',
      options: [
        '80 km/h',
        '60 km/h (or the posted limit if lower)',
        '50 km/h',
        '30 km/h'
      ],
      answer: 1,
      explanation: 'Alberta law requires drivers in the lane closest to a stopped emergency vehicle, tow truck, or highway maintenance vehicle with flashing lights to slow to 60 km/h (or the posted limit if lower).',
      simple: 'Slow to 60 km/h (or lower if posted) in the adjacent lane.',
      terms: ['move_over_law']
    },
    {
      id: 'speed_11',
      topic: 'speed',
      difficulty: 3,
      q: 'You are on a multi-lane 100 km/h highway and see a police cruiser stopped on the right shoulder with lights flashing. If you move over one full lane to the left so there is an empty lane between you and the cruiser, what speed rule applies?',
      options: [
        'You still must slow to 60 km/h in all lanes',
        'You must slow to 60 km/h in the adjacent lane; once safely in the non-adjacent lane, obey the posted limit while staying alert',
        'You must stop completely until the cruiser leaves',
        'You must slow to 30 km/h'
      ],
      answer: 1,
      explanation: 'The 60 km/h maximum applies specifically to the lane closest (adjacent) to the stopped emergency or tow vehicle. Leaving a buffer lane is the safest choice, and you must still watch for workers.',
      simple: '60 km/h applies to the lane right next to the stopped vehicle; moving over a lane leaves a safe buffer.',
      mnemonic: 'Slow to 60 in the lane next to the lights, or move over a lane.',
      terms: ['move_over_law']
    },
    {
      id: 'speed_12',
      topic: 'speed',
      difficulty: 2,
      q: 'Where does a posted school zone or playground zone end?',
      options: [
        'At the next intersection automatically',
        'At the sign marking the end of the zone or the next higher speed sign',
        '100 metres past the school building',
        'As soon as you pass the playground fence'
      ],
      answer: 1,
      explanation: 'The 30 km/h zone remains in effect until you pass the "End School/Playground Zone" sign or a sign showing a higher speed limit.',
      simple: 'Keep 30 km/h until you pass the end-of-zone or higher speed sign.'
    },
    {
      id: 'speed_13',
      topic: 'speed',
      difficulty: 2,
      q: 'Even when a highway is posted at 100 km/h, when is it illegal to drive 100 km/h?',
      options: [
        'Whenever you are in the right lane',
        'When weather, road, or visibility conditions make 100 km/h unsafe',
        'Whenever you are driving a compact car',
        'At night only if your headlights are on'
      ],
      answer: 1,
      explanation: 'Posted speed limits are maximums for ideal conditions. Driving too fast for fog, ice, heavy rain, or darkness is illegal and dangerous.',
      simple: 'Drive for the conditions—posted limits are for ideal weather only.'
    },
    {
      id: 'speed_14',
      topic: 'speed',
      difficulty: 2,
      q: 'What does "driving too slowly" mean on a multi-lane highway?',
      options: [
        'Driving 5 km/h under the limit',
        'Driving so slowly that you block or impede the normal, safe flow of traffic without good reason',
        'Driving in the right lane at 90 km/h in a 100 km/h zone',
        'Slowing down for a curve'
      ],
      answer: 1,
      explanation: 'Driving unnecessarily slowly can be as dangerous as speeding because it causes sudden braking and risky passing. If you must travel slowly, use the right lane.',
      simple: 'Do not block normal traffic flow unnecessarily; keep right if moving slowly.'
    },
    {
      id: 'speed_15',
      topic: 'speed',
      difficulty: 1,
      q: 'Which lane should slower-moving traffic use on a multi-lane highway?',
      options: [
        'The far-left lane',
        'The right-hand lane',
        'The centre lane only',
        'The paved shoulder'
      ],
      answer: 1,
      explanation: 'Slower vehicles should stay in the right-hand lane so faster traffic can pass safely on the left.',
      simple: 'Keep right when travelling slower than surrounding traffic.'
    },
    {
      id: 'speed_16',
      topic: 'speed',
      difficulty: 2,
      q: 'When entering a highway from an acceleration lane, what speed should you aim to reach before merging?',
      options: [
        'Half the highway speed limit',
        'Match the speed of the highway traffic',
        'Stop at the end of the ramp and wait',
        '30 km/h'
      ],
      answer: 1,
      explanation: 'Use the acceleration lane to bring your vehicle up to the speed of highway traffic so you can merge smoothly without forcing others to brake.',
      simple: 'Accelerate on the ramp to match highway traffic speed before merging.'
    },
    {
      id: 'speed_17',
      topic: 'speed',
      difficulty: 2,
      q: 'When exiting a highway onto an off-ramp, when should you begin slowing down?',
      options: [
        'On the main highway 500 metres before the exit',
        'After you have moved into the deceleration lane',
        'Right before the exit curve while still in the highway lane',
        'Only after passing the advisory speed sign'
      ],
      answer: 1,
      explanation: 'Maintain highway speed until you enter the deceleration lane, then slow down smoothly for the ramp.',
      simple: 'Move into the exit lane first, then slow down.'
    },
    {
      id: 'speed_18',
      topic: 'speed',
      difficulty: 3,
      q: 'If you double your vehicle\'s speed (for example, from 50 km/h to 100 km/h), how much does your braking distance increase?',
      options: [
        'It doubles (2 times)',
        'It triples (3 times)',
        'It roughly quadruples (4 times)',
        'It stays the same'
      ],
      answer: 2,
      explanation: 'Kinetic energy increases with the square of speed. Doubling your speed multiplies braking distance by roughly four times.',
      simple: '2x speed = ~4x braking distance.',
      mnemonic: 'Speed squared: 2x speed -> 2 x 2 = 4x stopping distance.'
    },
    {
      id: 'speed_19',
      topic: 'speed',
      difficulty: 2,
      q: 'What is "total stopping distance"?',
      options: [
        'Only the distance your tires skid',
        'Perception distance + reaction distance + braking distance',
        'The length of your car times two',
        'Reaction distance minus braking distance'
      ],
      answer: 1,
      explanation: 'Total stopping distance includes how far you travel while seeing the hazard (perception), moving your foot to the brake (reaction), and the car coming to a stop (braking).',
      simple: 'Total stop = see hazard + react + brake to zero.'
    },
    {
      id: 'speed_20',
      topic: 'speed',
      difficulty: 2,
      q: 'In an urban alley or back lane, how should you manage your speed?',
      options: [
        'Drive 50 km/h because it is an urban road',
        'Drive slowly (typically 15–20 km/h or posted limit) and watch for pedestrians and backing cars',
        'Drive 30 km/h only during school hours',
        'Honk continuously instead of slowing down'
      ],
      answer: 1,
      explanation: 'Alleys and lanes have blind corners, garages, and pedestrians. Drive very slowly and obey posted alley limits (commonly 15–20 km/h).',
      simple: 'Drive slowly in alleys and watch for people and backing vehicles.'
    },
    {
      id: 'speed_21',
      topic: 'speed',
      difficulty: 3,
      q: 'It is Sunday afternoon in July at 2:00 p.m. You enter a 30 km/h Playground Zone and a 30 km/h School Zone on the same trip. Which one requires you to slow to 30 km/h?',
      options: [
        'Both of them',
        'Neither of them',
        'Only the Playground Zone',
        'Only the School Zone'
      ],
      answer: 2,
      explanation: 'Playground zones are 30 km/h every day (including Sundays and summer) from 8:30 a.m. to 1 hour after sunset. School zones apply only on school days.',
      simple: 'Playground = every day; School = school days only.',
      mnemonic: 'Kids play in July on Sunday -> Playground 30 km/h is active!',
      trapFeedback: {
        0: 'School zones only apply on school days unless a local sign says otherwise.'
      },
      terms: ['playground_zone', 'school_zone']
    },
    {
      id: 'speed_22',
      topic: 'speed',
      difficulty: 2,
      q: 'What does a white "BEGINS 60" or "50 AHEAD" sign warn you to do?',
      options: [
        'Speed up immediately',
        'Prepare to adjust your speed to the new limit ahead',
        'Minimum speed is 60 km/h',
        'End of highway'
      ],
      answer: 1,
      explanation: 'Advance speed signs warn that a lower speed zone is coming up so you can decelerate smoothly before reaching the new limit sign.',
      simple: 'Speed-ahead sign = start slowing down for the upcoming limit.'
    },
    {
      id: 'speed_23',
      topic: 'speed',
      difficulty: 3,
      q: 'On a sunny day, you are driving 90 km/h on a 100 km/h highway and approach a curve with a yellow "60 km/h" advisory tab. What is the safest action?',
      options: [
        'Keep 90 km/h because 60 is just a suggestion',
        'Slow down to 60 km/h before entering the curve',
        'Brake hard halfway through the curve',
        'Speed up to get through the curve faster'
      ],
      answer: 1,
      explanation: 'Slow to the advisory speed (60 km/h) before entering the curve. Braking hard mid-curve can upset vehicle balance and cause a skid.',
      simple: 'Slow to the advisory speed before the curve, never brake hard inside it.',
      mnemonic: 'Slow BEFORE the turn, accelerate gently OUT of it.'
    },
    {
      id: 'speed_24',
      topic: 'speed',
      difficulty: 1,
      q: 'If you are driving slower than other traffic on a two-lane highway and several cars are backed up behind you, what is the courteous and safe thing to do?',
      options: [
        'Speed up above the speed limit',
        'Pull safely onto the shoulder or turnout where legal to let them pass',
        'Brake-check the car behind you',
        'Straddle the centre line'
      ],
      answer: 1,
      explanation: 'If you are holding up a line of traffic, pull safely off to the right where space and visibility allow so following drivers can pass safely.',
      simple: 'If traffic stacks up behind you, pull aside safely to let them pass.'
    },
    {
      id: 'speed_25',
      topic: 'speed',
      difficulty: 2,
      q: 'Why is driving faster than the flow of traffic—weaving from lane to lane—dangerous even if you are near the speed limit?',
      options: [
        'It uses slightly more windshield washer fluid',
        'It reduces reaction time and forces sudden lane changes into other drivers\' blind spots',
        'It wears out the horn',
        'It is only dangerous in winter'
      ],
      answer: 1,
      explanation: 'Weaving faster than surrounding traffic leaves little room for error and puts you into other drivers\' blind spots unexpectedly.',
      simple: 'Match safe traffic flow; weaving cuts reaction time and surprises others.'
    },
    {
      id: 'speed_26',
      topic: 'speed',
      difficulty: 3,
      q: 'At 100 km/h, about how far does a vehicle travel during a typical 1.5-second perception-and-reaction time before the brakes even engage?',
      options: [
        'About 5 metres',
        'About 15 metres',
        'About 42 metres',
        'About 100 metres'
      ],
      answer: 2,
      explanation: 'At 100 km/h you travel roughly 27.8 metres per second. In 1.5 seconds of seeing and reacting, your car covers about 42 metres before braking even begins.',
      simple: 'At 100 km/h you cover ~42 metres just reacting before braking starts.',
      mnemonic: '100 km/h ≈ 28 m/s -> 1.5 s reaction ≈ 42 m!'
    },

    // =========================================================
    // 3. RIGHT-OF-WAY (36 questions)
    // =========================================================
    {
      id: 'row_01',
      topic: 'row',
      difficulty: 1,
      q: 'At a four-way (all-way) stop, two vehicles arrive at the exact same time on intersecting streets. Who goes first?',
      options: [
        'The larger vehicle',
        'The vehicle on the left',
        'The vehicle on the right',
        'Whoever flashes their headlights first'
      ],
      answer: 2,
      explanation: 'At an all-way stop, the first vehicle to stop goes first. If two vehicles arrive at the exact same time, the driver on the left must yield to the driver on the right.',
      simple: 'Same-time arrival at a 4-way stop = vehicle on the RIGHT goes first.',
      terms: ['courtesy_corner', 'right_of_way']
    },
    {
      id: 'row_02',
      topic: 'row',
      difficulty: 1,
      q: 'At a four-way stop, you arrive clearly BEFORE another driver on your right. Who has the right-of-way?',
      options: [
        'The driver on your right always goes first',
        'You do, because you arrived and stopped first',
        'Whoever is turning right',
        'Whoever is going straight'
      ],
      answer: 1,
      explanation: 'At a four-way stop, arrival order comes first: the vehicle that comes to a complete stop first proceeds first. The "yield to the right" tie-breaker only applies when two arrive at the same time.',
      simple: 'First to stop goes first; yield to the right only on a tie.',
      trapFeedback: {
        0: 'Yielding to the right is only the tie-breaker when you arrive at the same time.'
      },
      terms: ['courtesy_corner']
    },
    {
      id: 'row_03',
      topic: 'row',
      difficulty: 2,
      q: 'Two vehicles arrive at a four-way stop facing each other at the same time. One is going straight and the other is turning left. Who goes first?',
      options: [
        'The vehicle turning left',
        'The vehicle going straight',
        'Both go at the same time',
        'Whoever honks first'
      ],
      answer: 1,
      explanation: 'When facing each other at an all-way stop, a left-turning driver must yield to an oncoming vehicle going straight or turning right.',
      simple: 'Left turn yields to oncoming traffic going straight.'
    },
    {
      id: 'row_04',
      topic: 'row',
      difficulty: 1,
      q: 'You approach an uncontrolled intersection (no signs or lights) at the same time as a car on your right. What must you do?',
      options: [
        'Speed up to clear the intersection',
        'Yield the right-of-way to the vehicle on your right',
        'Expect the car on your right to stop',
        'Proceed if you are on a paved road'
      ],
      answer: 1,
      explanation: 'At an uncontrolled intersection, you must slow down and yield to any vehicle already in the intersection or approaching from your right.',
      simple: 'Uncontrolled intersection = yield to the vehicle on your right.',
      terms: ['uncontrolled_intersection', 'right_of_way']
    },
    {
      id: 'row_05',
      topic: 'row',
      difficulty: 2,
      q: 'You are driving on a road that ends at an uncontrolled T-intersection. Who must yield?',
      options: [
        'Traffic on the through road',
        'Traffic on the terminating (ending) road must yield to traffic on the through road',
        'Whoever is travelling slower',
        'Traffic turning right onto the ending road'
      ],
      answer: 1,
      explanation: 'At an uncontrolled T-intersection, vehicles on the road that ends (the stem of the T) must yield to all traffic on the continuous through road.',
      simple: 'At a T-intersection, the ending road yields to the through road.',
      terms: ['t_intersection']
    },
    {
      id: 'row_06',
      topic: 'row',
      difficulty: 1,
      q: 'You want to turn left at a green traffic light (no green arrow). Who must you yield to?',
      options: [
        'Only pedestrians',
        'Oncoming traffic and pedestrians in the crosswalk',
        'Traffic behind you',
        'Nobody; green means you have full priority'
      ],
      answer: 1,
      explanation: 'On a solid green light, a left-turning driver must yield to all oncoming vehicles close enough to be a hazard and to pedestrians crossing the street.',
      simple: 'Left turn on green = yield to oncoming traffic and pedestrians.'
    },
    {
      id: 'row_07',
      topic: 'row',
      difficulty: 2,
      q: 'In Alberta, may you make a right turn at a red traffic light?',
      options: [
        'No, never',
        'Yes, after coming to a complete stop and yielding, unless a sign prohibits it',
        'Yes, without stopping if no cars are coming',
        'Only between midnight and 5:00 a.m.'
      ],
      answer: 1,
      explanation: 'Right turns on a red light are permitted in Alberta unless a "No Right Turn on Red" sign is posted. You must first come to a full stop and yield to traffic and pedestrians.',
      simple: 'Right on red = full stop first, then yield, unless a sign forbids it.'
    },
    {
      id: 'row_08',
      topic: 'row',
      difficulty: 3,
      q: 'When may you make a LEFT turn on a red light in Alberta?',
      options: [
        'Never under any circumstances',
        'From a one-way street onto another one-way street, after a full stop and yielding, unless prohibited',
        'From a two-way street onto a one-way street',
        'Whenever no oncoming traffic is visible'
      ],
      answer: 1,
      explanation: 'In Alberta, a left turn on red is legal ONLY when turning from a one-way street onto another one-way street, after stopping completely and yielding, unless a sign prohibits it.',
      simple: 'Left on red is ONLY allowed from a one-way onto a one-way.',
      mnemonic: 'One-way to One-way = the only red-light left.'
    },
    {
      id: 'row_09',
      topic: 'row',
      difficulty: 1,
      q: 'A school bus is stopped ahead with its alternating flashing RED lights on and stop arm extended on an undivided two-lane highway. What must you do?',
      options: [
        'Slow to 30 km/h and pass carefully',
        'Stop at least 20 metres away in both directions until the red lights stop flashing',
        'Only stop if you are behind the bus',
        'Stop 5 metres away'
      ],
      answer: 1,
      explanation: 'On an undivided highway, traffic in BOTH directions must stop at least 20 metres from a school bus displaying alternating flashing red lights and wait until the lights stop flashing.',
      simple: 'Undivided road + school bus flashing reds = BOTH directions stop >= 20 m away.'
    },
    {
      id: 'row_10',
      topic: 'row',
      difficulty: 2,
      q: 'You are driving in the opposite direction on a divided highway (with a raised median or grassy strip) when a school bus stops on the other side with flashing red lights. Must you stop?',
      options: [
        'Yes, always stop',
        'No, oncoming traffic separated by a physical median does not have to stop',
        'Only if you are in the left lane',
        'Yes, slow to 30 km/h and stop for 5 seconds'
      ],
      answer: 1,
      explanation: 'On a highway divided by a physical median, only traffic travelling behind the bus (on the same side) must stop. Oncoming traffic on the other side of the median may proceed with caution.',
      simple: 'Divided highway with median: traffic behind stops; oncoming does not.',
      trapFeedback: {
        0: 'A physical median separates the roadways, so oncoming traffic does not stop—but always stay alert for children.'
      },
      terms: ['median']
    },
    {
      id: 'row_11',
      topic: 'row',
      difficulty: 2,
      q: 'A school bus has its flashing AMBER (yellow) lights on, not red lights yet. What does this tell you?',
      options: [
        'You must stop 20 m away immediately',
        'The bus is preparing to stop; slow down and prepare to stop',
        'The bus is broken down',
        'Speed up to pass before the reds turn on'
      ],
      answer: 1,
      explanation: 'Flashing amber lights warn that the school bus is about to stop to load or unload students and the red lights will soon activate. Slow down and prepare to stop.',
      simple: 'Flashing amber on a school bus = slow down, red lights are next.'
    },
    {
      id: 'row_12',
      topic: 'row',
      difficulty: 1,
      q: 'An ambulance with sirens and flashing lights approaches from behind you. What must you do?',
      options: [
        'Speed up to stay ahead of it',
        'Pull as far to the right as safely possible and come to a complete stop',
        'Stop immediately in the middle of the lane',
        'Wave it around you while keeping speed'
      ],
      answer: 1,
      explanation: 'When an emergency vehicle approaches with lights and siren, safely steer to the right edge of the road and stop until it has passed.',
      simple: 'Emergency lights/siren = pull right and stop.'
    },
    {
      id: 'row_13',
      topic: 'row',
      difficulty: 2,
      q: 'How far behind a responding emergency vehicle (with lights/siren on) must you stay?',
      options: [
        'At least 20 metres',
        'At least 50 metres',
        'At least 150 metres',
        'At least 300 metres'
      ],
      answer: 2,
      explanation: 'Alberta law requires drivers to stay at least 150 metres behind a responding emergency vehicle.',
      simple: 'Stay at least 150 m behind a responding emergency vehicle.',
      trapFeedback: {
        0: '20 metres is the school bus stopping distance, not the emergency following distance.'
      }
    },
    {
      id: 'row_14',
      topic: 'row',
      difficulty: 2,
      q: 'When approaching a roundabout (traffic circle), who has the right-of-way?',
      options: [
        'Vehicles entering the roundabout',
        'Vehicles already inside the roundabout',
        'Vehicles on the right entering at the same time',
        'Larger commercial vehicles only'
      ],
      answer: 1,
      explanation: 'Traffic already circulating inside the roundabout has the right-of-way. Yield before entering, and always travel counter-clockwise.',
      simple: 'Roundabout: traffic already inside has the right-of-way.'
    },
    {
      id: 'row_15',
      topic: 'row',
      difficulty: 2,
      q: 'When exiting a roundabout, what signal must you use?',
      options: [
        'Left signal',
        'Right signal',
        'Hazard lights',
        'No signal is needed'
      ],
      answer: 1,
      explanation: 'Always signal RIGHT just before your exit in a roundabout so waiting drivers know you are leaving the circle.',
      simple: 'Signal RIGHT to exit a roundabout.'
    },
    {
      id: 'row_16',
      topic: 'row',
      difficulty: 3,
      q: 'In a two-lane roundabout, you want to turn LEFT (take the third exit). Which lane should you enter from?',
      options: [
        'The right lane',
        'The left (inside) lane',
        'Either lane is fine',
        'The shoulder'
      ],
      answer: 1,
      explanation: 'To turn left or go past the second exit in a two-lane roundabout, enter from the left lane, stay in the inside lane, and signal right to exit into the left lane.',
      simple: 'Left turn in a 2-lane roundabout = use the left (inside) lane.',
      mnemonic: 'Right lane = right or straight. Left lane = straight or left.'
    },
    {
      id: 'row_17',
      topic: 'row',
      difficulty: 2,
      q: 'You are backing out of a driveway or alley onto a street. Who has the right-of-way?',
      options: [
        'You, once your rear bumper is in the lane',
        'All pedestrians on the sidewalk and all vehicles on the street',
        'Only vehicles approaching from your left',
        'Only cyclists'
      ],
      answer: 1,
      explanation: 'When entering a street from a driveway, alley, or parking lot, you must stop before the sidewalk and yield to all pedestrians and street traffic.',
      simple: 'Leaving a driveway/alley = stop before the sidewalk and yield to everyone.'
    },
    {
      id: 'row_18',
      topic: 'row',
      difficulty: 1,
      q: 'What does "right-of-way" mean in traffic law?',
      options: [
        'You may force your way into traffic if you have priority',
        'One road user has priority to proceed, while others must yield—right-of-way is given, never taken',
        'The fastest vehicle always goes first',
        'Only police officers decide who goes first'
      ],
      answer: 1,
      explanation: 'Right-of-way is a rule of yielding, not a license to cause a collision. Even when you have the right-of-way, you must still drive defensively to avoid a crash.',
      simple: 'Right-of-way is given by yielding, never forced.',
      terms: ['right_of_way']
    },
    {
      id: 'row_19',
      topic: 'row',
      difficulty: 2,
      q: 'At a Yield sign, you see no traffic or pedestrians anywhere near the intersection. What should you do?',
      options: [
        'Come to a full 3-second stop anyway',
        'Slow down, check carefully, and proceed without stopping if clearly safe',
        'Accelerate through without looking',
        'Turn on your hazard lights'
      ],
      answer: 1,
      explanation: 'Unlike a Stop sign, a Yield sign requires you to slow down and check; you only need to stop if traffic or pedestrians make it unsafe to enter.',
      simple: 'Yield = slow down and check; stop only if needed.'
    },
    {
      id: 'row_20',
      topic: 'row',
      difficulty: 2,
      q: 'You are stopped at a red light behind a white stop line, and there is a marked crosswalk ahead of you. Where must your vehicle stop?',
      options: [
        'With your front wheels on the crosswalk',
        'Before the stop line (or before the crosswalk if there is no line)',
        'Right up to the curb corner',
        'Wherever you can see cross traffic'
      ],
      answer: 1,
      explanation: 'Always stop before the painted stop line. If there is no stop line, stop before the crosswalk—never block pedestrians.',
      simple: 'Stop before the stop line or crosswalk.'
    },
    {
      id: 'row_21',
      topic: 'row',
      difficulty: 3,
      q: 'At a rural railway crossing with no gates or lights, a train is approaching. Where must you stop?',
      options: [
        'Within 1 metre of the track',
        'Between 5 metres and 15 metres from the nearest rail',
        'At least 30 metres away',
        'Only if the train blows its whistle'
      ],
      answer: 1,
      explanation: 'When stopping for a train at a railway crossing, stop at least 5 metres (and no more than 15 metres) from the nearest rail.',
      simple: 'Stop 5 m to 15 m from the nearest railway rail.',
      mnemonic: '5 to 15 metres keeps you clear of the train\'s overhang.'
    },
    {
      id: 'row_22',
      topic: 'row',
      difficulty: 2,
      q: 'After a train passes a multi-track railway crossing, when is it safe to cross?',
      options: [
        'Immediately as the last car clears',
        'Only after checking both ways to be sure a second train is not coming on another track',
        'As soon as the crossing bells slow down',
        'When the car behind you honks'
      ],
      answer: 1,
      explanation: 'A second train may be hidden behind the first train on an adjacent track. Always wait until you can see clearly in both directions and any warning lights/gates have stopped.',
      simple: 'Wait and check for a second train on another track before crossing.'
    },
    {
      id: 'row_23',
      topic: 'row',
      difficulty: 2,
      q: 'A traffic control person (flagperson) in a construction zone directs you to stop, even though the traffic light ahead is green. Who must you obey?',
      options: [
        'The green traffic light',
        'The flagperson',
        'Whichever lets you go faster',
        'Neither—wait for police'
      ],
      answer: 1,
      explanation: 'Directions from a peace officer or an authorized flagperson in a construction zone override normal traffic signs and signals.',
      simple: 'Obey flagpersons and police officers over traffic lights.'
    },
    {
      id: 'row_24',
      topic: 'row',
      difficulty: 2,
      q: 'You are in a merge lane entering a busy highway. Who has the right-of-way?',
      options: [
        'Traffic already on the highway has priority, though merging is a shared responsibility',
        'The merging vehicle always has the right-of-way',
        'Whoever is driving faster',
        'Large trucks must always yield to merging cars'
      ],
      answer: 0,
      explanation: 'Highway traffic is not required to stop for merging vehicles, though courteous highway drivers adjust speed or change lanes when safe. Merging drivers must match speed and find a safe gap.',
      simple: 'Match highway speed and merge into a safe gap; highway traffic has priority.'
    },
    {
      id: 'row_25',
      topic: 'row',
      difficulty: 2,
      q: 'You enter an intersection on a green light to turn left, and the light turns yellow while you are waiting for oncoming traffic. What should you do?',
      options: [
        'Reverse back behind the crosswalk',
        'Complete your left turn safely as soon as oncoming traffic stops or clears',
        'Stay stopped in the middle of the intersection through the red',
        'Turn right instead'
      ],
      answer: 1,
      explanation: 'If you are already lawfully inside the intersection waiting to turn left, clear the intersection safely once oncoming traffic stops for the yellow/red light.',
      simple: 'If already in the intersection, clear it safely once oncoming traffic stops.'
    },
    {
      id: 'row_26',
      topic: 'row',
      difficulty: 3,
      q: 'When waiting inside an intersection to make a left turn, how should your front wheels be pointed?',
      options: [
        'Turned sharply to the left so you are ready to go',
        'Pointed straight ahead',
        'Turned to the right',
        'It does not matter'
      ],
      answer: 1,
      explanation: 'Keep your front wheels pointed straight ahead while waiting to turn left. If you are rear-ended, straight wheels prevent your car from being pushed into oncoming traffic.',
      simple: 'Keep wheels straight while waiting to turn left so a rear-end hit won\'t push you into oncoming cars.',
      mnemonic: 'Straight wheels = safe shield against oncoming lanes.'
    },
    {
      id: 'row_27',
      topic: 'row',
      difficulty: 2,
      q: 'A funeral procession with headlights on is passing through an intersection after the lead vehicle entered on green. What should other drivers do?',
      options: [
        'Cut through the middle of the procession',
        'Yield and allow the procession to stay together safely',
        'Honk to break up the line',
        'Pass the procession on the shoulder'
      ],
      answer: 1,
      explanation: 'Drivers should yield the right-of-way to a funeral procession (except for emergency vehicles) and avoid cutting between vehicles in the procession.',
      simple: 'Do not cut through a funeral procession; let it pass together.'
    },
    {
      id: 'row_28',
      topic: 'row',
      difficulty: 2,
      q: 'You approach an intersection where a pedestrian is standing at an unmarked corner (no painted lines) clearly waiting to cross. Must you yield?',
      options: [
        'No, unmarked corners are not crosswalks',
        'Yes, every intersection has an unmarked crosswalk unless signs prohibit crossing',
        'Only if the pedestrian waves',
        'Only in school zones'
      ],
      answer: 1,
      explanation: 'In Alberta, an unmarked crosswalk exists at every intersection where sidewalks meet, even without painted lines. Drivers must yield to pedestrians crossing there.',
      simple: 'Unmarked corners are still legal crosswalks—yield to pedestrians.'
    },
    {
      id: 'row_29',
      topic: 'row',
      difficulty: 3,
      q: 'The vehicle in the lane beside you stops at a crosswalk on a two-lane-per-direction road. You cannot see anyone yet. What must you do?',
      options: [
        'Pass carefully at 30 km/h',
        'Stop before passing that vehicle, because a pedestrian may be hidden in front of it',
        'Honk and continue at the speed limit',
        'Change lanes around it'
      ],
      answer: 1,
      explanation: 'It is illegal and extremely dangerous to pass a vehicle that has stopped at a crosswalk. The stopped vehicle blocks your view of a crossing pedestrian.',
      simple: 'Never pass a vehicle stopped at a crosswalk—a hidden pedestrian may be crossing.',
      mnemonic: 'Stopped car at crosswalk = invisible pedestrian shield. Stop too!'
    },
    {
      id: 'row_30',
      topic: 'row',
      difficulty: 2,
      q: 'When an emergency vehicle is stopped on the roadside with flashing lights, what two options does Alberta\'s Move-Over rule give you?',
      options: [
        'Speed up or honk',
        'Move over to leave an empty lane if safe, OR slow to 60 km/h (or posted limit if lower) in the adjacent lane',
        'Stop completely in your lane',
        'Flash your high beams'
      ],
      answer: 1,
      explanation: 'Either move over one lane away from the stopped emergency/tow vehicle when safe, or slow to 60 km/h (or lower if posted) when passing in the adjacent lane.',
      simple: 'Move over a lane if safe, or slow to 60 km/h.',
      terms: ['move_over_law']
    },
    {
      id: 'row_31',
      topic: 'row',
      difficulty: 2,
      q: 'If you are already in an intersection when an emergency vehicle approaches with sirens, what should you do?',
      options: [
        'Stop dead in the middle of the intersection',
        'Clear the intersection first, then pull to the right and stop',
        'Reverse out of the intersection',
        'Turn left in front of the emergency vehicle'
      ],
      answer: 1,
      explanation: 'Never stop inside an intersection where you could block the emergency vehicle\'s path. Drive through to clear the intersection, then pull right and stop.',
      simple: 'Clear the intersection first, then pull right and stop.'
    },
    {
      id: 'row_32',
      topic: 'row',
      difficulty: 2,
      q: 'On a narrow mountain road where two vehicles meet and cannot pass, which vehicle has the right-of-way?',
      options: [
        'The vehicle going downhill',
        'The vehicle going uphill generally has priority; the downhill driver should back up or pull over where safe',
        'The heavier vehicle',
        'Whichever arrived last'
      ],
      answer: 1,
      explanation: 'It is harder and more dangerous to restart or reverse uphill, so the downhill vehicle should yield by pulling into a safe turnout or backing to a wider spot.',
      simple: 'On narrow hills, downhill yields to uphill.'
    },
    {
      id: 'row_33',
      topic: 'row',
      difficulty: 3,
      q: 'You face a Yield sign while an intersecting cross street has no signs at all. A car on the cross street is approaching from your LEFT. Who goes first?',
      options: [
        'You do, because you are on their right',
        'The car on the cross street, because you have a Yield sign',
        'Both stop and flip a coin',
        'Whoever reaches the painted line first'
      ],
      answer: 1,
      explanation: 'The "yield to the right" rule applies only at uncontrolled intersections. When YOU have a Yield sign, you must yield to all cross traffic from both left and right.',
      simple: 'A Yield sign means yield to cross traffic from BOTH directions.',
      mnemonic: 'Signs beat the right-hand rule: Yield sign yields to everybody.'
    },
    {
      id: 'row_34',
      topic: 'row',
      difficulty: 2,
      q: 'A transit bus in an urban area signals left to pull back into traffic from a bus stop bay. What should you do?',
      options: [
        'Speed up to pass before it pulls out',
        'Slow down and yield to allow the bus to re-enter traffic safely',
        'Honk to tell the bus to wait',
        'Flash your high beams'
      ],
      answer: 1,
      explanation: 'Be courteous and yield when a transit bus signals to pull back into the traffic lane from a bus bay or stop.',
      simple: 'Yield to let signalling transit buses re-enter traffic.'
    },
    {
      id: 'row_35',
      topic: 'row',
      difficulty: 2,
      q: 'What should you do when approaching a roundabout with a pedestrian crosswalk right before the entry?',
      options: [
        'Focus only on cars inside the circle',
        'Yield to pedestrians in the crosswalk first, then yield to traffic inside the roundabout',
        'Drive onto the crosswalk while waiting for a gap',
        'Ignore pedestrians until exiting'
      ],
      answer: 1,
      explanation: 'Always check and yield for pedestrians at the entry crosswalk before pulling up to the yield line for the roundabout.',
      simple: 'Check crosswalk pedestrians first, then roundabout traffic.'
    },
    {
      id: 'row_36',
      topic: 'row',
      difficulty: 3,
      q: 'At a four-way stop, three vehicles arrive at the exact same moment (North, East, and West). Who goes first?',
      options: [
        'The vehicle on the far left (West)',
        'The vehicle with no one on its right (East)',
        'All three go together',
        'Whoever is going straight'
      ],
      answer: 1,
      explanation: 'When three vehicles arrive at once, each yields to the vehicle on their right. The one with nobody to its right (East, in North-East-West) has the clear right-of-way to go first.',
      simple: 'When 3 arrive together, the one with an empty right side goes first.',
      mnemonic: 'Empty right = goes first.'
    },
    // =========================================================
    // 4. LANES, TURNS & SIGNALS (26 questions)
    // =========================================================
    {
      id: 'lanes_01',
      topic: 'lanes',
      difficulty: 1,
      q: 'In an urban or residential area, how far before a turn or lane change must you activate your turn signal?',
      options: [
        'At least 5 metres',
        'At least 15 metres',
        'At least 30 metres',
        'At least 150 metres'
      ],
      answer: 2,
      explanation: 'In urban and residential areas, you must signal at least 30 metres before turning or changing lanes.',
      simple: 'Urban signal = at least 30 metres before turning.',
      trapFeedback: {
        3: '150 metres is the rural highway distance; urban roads require at least 30 metres.'
      }
    },
    {
      id: 'lanes_02',
      topic: 'lanes',
      difficulty: 2,
      q: 'On a rural highway, how far before turning or changing lanes should you signal?',
      options: [
        'At least 30 metres',
        'At least 60 metres',
        'At least 100 metres',
        'At least 150 metres'
      ],
      answer: 3,
      explanation: 'At higher rural highway speeds, you must signal at least 150 metres before turning or changing lanes to give following drivers enough warning.',
      simple: 'Rural highway signal = at least 150 metres before turning.',
      mnemonic: '30 m in town, 150 m on highway (5x farther for highway speed).'
    },
    {
      id: 'lanes_03',
      topic: 'lanes',
      difficulty: 1,
      q: 'What is the correct four-step sequence for making a safe lane change?',
      options: [
        'Signal -> Move -> Mirror -> Shoulder check',
        'Mirror -> Signal -> Shoulder check -> Move when safe',
        'Shoulder check -> Move -> Signal',
        'Honk -> Signal -> Move'
      ],
      answer: 1,
      explanation: 'Always check your mirrors first, signal your intention, perform a quick shoulder check into your blind spot, and only then move smoothly into the lane.',
      simple: 'Mirror -> Signal -> Shoulder Check -> Move.',
      terms: ['shoulder_check', 'blind_spot']
    },
    {
      id: 'lanes_04',
      topic: 'lanes',
      difficulty: 1,
      q: 'Why must you still do a shoulder check even if your side mirrors are properly adjusted?',
      options: [
        'To check your passengers',
        'Because mirrors cannot show vehicles hidden in your blind spots beside your rear quarters',
        'It is only required at night',
        'To look at street signs'
      ],
      answer: 1,
      explanation: 'Every vehicle has blind spots beside the rear doors and fenders that side mirrors miss. A quick glance over your shoulder checks that space before you steer.',
      simple: 'Shoulder checks catch vehicles hiding in your blind spot.',
      terms: ['shoulder_check', 'blind_spot']
    },
    {
      id: 'lanes_05',
      topic: 'lanes',
      difficulty: 1,
      q: 'What does a solid yellow line on your side of the centre line mean?',
      options: [
        'Passing is permitted if no cars are coming',
        'Do not cross the line to pass',
        'Two-way left-turn lane',
        'Bike lane boundary'
      ],
      answer: 1,
      explanation: 'A solid yellow line on your side of the centre line means passing is prohibited because sightlines or road conditions make it unsafe.',
      simple: 'Solid yellow on your side = no passing.',
      terms: ['solid_line']
    },
    {
      id: 'lanes_06',
      topic: 'lanes',
      difficulty: 1,
      q: 'What does a broken (dashed) yellow centre line mean?',
      options: [
        'One-way street',
        'Passing is permitted when the oncoming lane is clear and safe',
        'Passing is prohibited in both directions',
        'Parking lane'
      ],
      answer: 1,
      explanation: 'A broken yellow line separates opposing traffic and allows you to cross to pass when the way ahead is clear and safe.',
      simple: 'Broken yellow line = passing allowed when clear.',
      terms: ['broken_line']
    },
    {
      id: 'lanes_07',
      topic: 'lanes',
      difficulty: 2,
      q: 'When there is a solid yellow line on your side AND a broken yellow line on the oncoming side, who is allowed to pass?',
      options: [
        'You may pass',
        'Oncoming traffic may pass when clear, but you may not',
        'Both directions may pass',
        'Neither direction may pass'
      ],
      answer: 1,
      explanation: 'Only the side with the broken line may cross to pass. Since the solid line is on your side, you must stay in your lane.',
      simple: 'You obey the line on YOUR side: solid = stay put, broken = may pass.'
    },
    {
      id: 'lanes_08',
      topic: 'lanes',
      difficulty: 1,
      q: 'What colour are lane lines that separate traffic moving in the SAME direction?',
      options: [
        'Yellow',
        'White',
        'Orange',
        'Blue'
      ],
      answer: 1,
      explanation: 'White lines separate lanes of traffic travelling in the same direction (or mark the right edge of the road). Yellow lines separate opposing traffic.',
      simple: 'White = same direction; Yellow = opposite directions.'
    },
    {
      id: 'lanes_09',
      topic: 'lanes',
      difficulty: 2,
      q: 'What does a solid white line between two lanes travelling in the same direction indicate?',
      options: [
        'Change lanes freely',
        'Lane changing is prohibited or strongly discouraged (such as near intersections)',
        'Oncoming traffic is on the left',
        'Reserved for motorcycles only'
      ],
      answer: 1,
      explanation: 'A solid white line between same-direction lanes means you should stay in your lane and not change lanes across it.',
      simple: 'Solid white line = stay in your lane.',
      terms: ['solid_line']
    },
    {
      id: 'lanes_10',
      topic: 'lanes',
      difficulty: 2,
      q: 'What is a shared centre lane bordered by a solid yellow line and a broken yellow line on both sides used for?',
      options: [
        'Passing slower vehicles',
        'Two-way left turns only',
        'Parking during business hours',
        'Emergency vehicle parking'
      ],
      answer: 1,
      explanation: 'A two-way left-turn lane is used by traffic in either direction solely to move out of through traffic and wait to turn left. Never use it for passing or driving long distances.',
      simple: 'Shared centre lane = left turns only, never for passing.',
      terms: ['two_way_left_turn']
    },
    {
      id: 'lanes_11',
      topic: 'lanes',
      difficulty: 2,
      q: 'When turning left from a two-way street onto another two-way street, which lane should you start from and turn into?',
      options: [
        'Start from the right lane and turn into the curb lane',
        'Start from the lane closest to the centre line and turn into the lane just to the right of the centre line',
        'Start from any lane and finish in any lane',
        'Swing wide into the far-right lane'
      ],
      answer: 1,
      explanation: 'Turn from the left-most legal lane into the nearest legal lane on the new street (just right of the yellow centre line), then change lanes later if needed.',
      simple: 'Left turn: nearest centre line -> nearest centre line.'
    },
    {
      id: 'lanes_12',
      topic: 'lanes',
      difficulty: 2,
      q: 'When making a right turn at an intersection, which lane must you turn into?',
      options: [
        'The far-left lane',
        'The lane closest to the right curb (unless pavement markings direct otherwise)',
        'Either lane on a two-lane road',
        'The centre turn lane'
      ],
      answer: 1,
      explanation: 'Always turn right from the right-most lane into the right-most curb lane on the cross street, unless dual-turn lane markings guide you otherwise.',
      simple: 'Right turn: right curb lane -> right curb lane.'
    },
    {
      id: 'lanes_13',
      topic: 'lanes',
      difficulty: 3,
      q: 'You are turning left from a TWO-WAY street onto a ONE-WAY street. Which lane should you turn into?',
      options: [
        'The right curb lane',
        'The left-most (curb) lane of the one-way street',
        'The middle lane',
        'Any lane is legal'
      ],
      answer: 1,
      explanation: 'When turning left onto a one-way street, turn into the nearest legal lane—the left-most lane next to the left curb.',
      simple: 'Left onto a one-way street = turn into the left-most lane.',
      mnemonic: 'Nearest legal lane rule: Left turns always aim for the left-most lane.'
    },
    {
      id: 'lanes_14',
      topic: 'lanes',
      difficulty: 3,
      q: 'Where is a U-turn PROHIBITED in Alberta even if no "No U-Turn" sign is posted?',
      options: [
        'On a quiet residential street with no intersections',
        'At an intersection controlled by traffic lights (unless permitted), on curves/hills with limited sight, or in school/playground zones',
        'In a cul-de-sac',
        'In an empty parking lot'
      ],
      answer: 1,
      explanation: 'In Alberta, U-turns are prohibited at signalized intersections unless a sign permits them, between intersections in urban areas (on a roadway), on curves or hillcrests with restricted sightlines, and where prohibited by sign.',
      simple: 'No U-turns at traffic lights (unless signed), on hills/curves, or where unsafe.',
      mnemonic: 'No U-turn at lights, crests, curves, or mid-block in town.'
    },
    {
      id: 'lanes_15',
      topic: 'lanes',
      difficulty: 2,
      q: 'When two lanes merge into one in heavy, slow-moving traffic (such as before a construction lane closure), what is the recommended "zipper merge" technique?',
      options: [
        'Merge 1 km early and block the ending lane',
        'Use both lanes up to the merge point, then take turns alternating one-for-one',
        'Race ahead and cut in without signalling',
        'Stop in the ending lane until it clears completely'
      ],
      answer: 1,
      explanation: 'A zipper merge uses all available road space up to the taper, then drivers alternate smoothly one-by-one like zipper teeth—reducing backups and sudden lane changes.',
      simple: 'Use both lanes to the merge point, then alternate one-for-one.',
      terms: ['zipper_merge']
    },
    {
      id: 'lanes_16',
      topic: 'lanes',
      difficulty: 2,
      q: 'What is a "weave zone" on a highway?',
      options: [
        'A lane for weaving motorcycles',
        'A section where an on-ramp and off-ramp share the same auxiliary lane so entering and exiting cars cross paths',
        'A bumpy section of gravel road',
        'A zigzag pedestrian crosswalk'
      ],
      answer: 1,
      explanation: 'In a weave zone, entering drivers accelerate and merge left while exiting drivers decelerate and move right in the same stretch. Signal early and adjust speed cooperatively.',
      simple: 'Weave zone = shared ramp lane where entering and exiting cars cross paths.',
      terms: ['weave_zone']
    },
    {
      id: 'lanes_17',
      topic: 'lanes',
      difficulty: 2,
      q: 'On a two-lane highway, you want to pass a slower vehicle ahead. When is it safe to pull back into the right lane?',
      options: [
        'As soon as your front bumper passes their front bumper',
        'When you can see both of the passed vehicle\'s headlights in your inside rear-view mirror',
        'After counting to 2 seconds',
        'Immediately after passing their rear bumper'
      ],
      answer: 1,
      explanation: 'Before returning to the right lane after passing, wait until you can see the entire front of the passed vehicle (both headlights) in your interior rear-view mirror.',
      simple: 'Wait until you see both headlights in your rear-view mirror before moving back.'
    },
    {
      id: 'lanes_18',
      topic: 'lanes',
      difficulty: 2,
      q: 'What should you do if another driver starts to pass you on a two-lane highway?',
      options: [
        'Speed up to make them work harder',
        'Maintain a steady speed or ease off slightly and stay to the right of your lane',
        'Move into the left lane to block them',
        'Slam on your brakes'
      ],
      answer: 1,
      explanation: 'Never speed up while being passed. Keep a steady speed (or slow slightly if needed) and stay well to the right so they can complete the pass safely.',
      simple: 'Never speed up when being passed; hold steady and stay right.'
    },
    {
      id: 'lanes_19',
      topic: 'lanes',
      difficulty: 2,
      q: 'When is passing on the RIGHT permitted on an Alberta roadway?',
      options: [
        'By driving onto the gravel shoulder',
        'On a multi-lane road with two or more lanes in your direction, or when the vehicle ahead is turning left and there is a paved lane',
        'Whenever the car ahead is going the speed limit',
        'Never under any circumstances'
      ],
      answer: 1,
      explanation: 'You may pass on the right on a one-way or multi-lane road with two or more lanes moving in your direction, or when the vehicle ahead is turning left and space is available on the paved roadway (never drive on the shoulder to pass).',
      simple: 'Pass on the right only on multi-lane roads or around a left-turning vehicle—never on the shoulder.'
    },
    {
      id: 'lanes_20',
      topic: 'lanes',
      difficulty: 2,
      q: 'What does a white diamond painted on a traffic lane (often with a bus or bicycle symbol) mean?',
      options: [
        'Passing zone ahead',
        'Reserved lane for specific vehicles (such as buses, HOV, or bicycles)',
        'Parking permitted during posted hours',
        'Railway crossing ahead'
      ],
      answer: 1,
      explanation: 'A white diamond on the pavement marks a reserved lane—only the vehicles shown on accompanying signs (buses, taxis, carpools, or bikes) may use it during posted hours.',
      simple: 'White diamond on pavement = reserved lane (bus/HOV/bike).'
    },
    {
      id: 'lanes_21',
      topic: 'lanes',
      difficulty: 1,
      q: 'Where should you position your vehicle within your lane during normal driving?',
      options: [
        'Hugging the yellow centre line',
        'Centred in your lane',
        'Straddling the right edge line',
        'As close to parked cars as possible'
      ],
      answer: 1,
      explanation: 'Keep your vehicle centred in your lane to maintain maximum space cushion from oncoming traffic on the left and parked cars or shoulders on the right.',
      simple: 'Stay centred in your lane for the best safety buffer.'
    },
    {
      id: 'lanes_22',
      topic: 'lanes',
      difficulty: 2,
      q: 'If your turn signal light burns out or stops working, what must you use instead?',
      options: [
        'Hazard lights',
        'Standard hand-and-arm signals out the driver\'s window',
        'Honking before every turn',
        'Nothing—just turn slowly'
      ],
      answer: 1,
      explanation: 'If your vehicle\'s electric turn signals fail, use legal arm signals (left arm straight out = left turn; bent up = right turn; bent down = stop/slow) and get the bulb repaired promptly.',
      simple: 'Use hand-and-arm signals if your indicator lights fail.'
    },
    {
      id: 'lanes_23',
      topic: 'lanes',
      difficulty: 3,
      q: 'What is the correct hand-and-arm signal for a RIGHT turn?',
      options: [
        'Left arm extended straight out horizontally',
        'Left arm extended out and bent upward at a 90-degree angle',
        'Left arm extended out and bent downward',
        'Right arm waved out the passenger window'
      ],
      answer: 1,
      explanation: 'Using your left arm out the driver\'s window: straight out = left turn; bent upward at 90° = right turn; bent downward = slowing or stopping.',
      simple: 'Left arm bent UP = right turn.',
      mnemonic: 'Up = Right, Out = Left, Down = Stop.'
    },
    {
      id: 'lanes_24',
      topic: 'lanes',
      difficulty: 2,
      q: 'How close to a hillcrest or curve must you avoid passing on a two-lane highway?',
      options: [
        'Only within 10 metres',
        'Anywhere you cannot see far enough ahead to complete the pass safely before meeting oncoming traffic',
        'Only if a sign is posted',
        'Within 50 metres'
      ],
      answer: 1,
      explanation: 'Never start a pass near a hillcrest, curve, or dip where your view of oncoming traffic is blocked.',
      simple: 'Never pass where hills, curves, or dips block your view ahead.'
    },
    {
      id: 'lanes_25',
      topic: 'lanes',
      difficulty: 2,
      q: 'You are in the right lane of a two-lane street and miss your right turn. What should you do?',
      options: [
        'Stop and back up to the intersection',
        'Continue to the next intersection or safe place to turn around',
        'Make a sudden U-turn in the middle of the block',
        'Reverse with hazard lights on'
      ],
      answer: 1,
      explanation: 'Never stop and back up on a roadway or make a sudden unsafe turn. Drive on to the next intersection and loop back safely.',
      simple: 'Missed your turn? Keep going and turn around safely ahead.'
    },
    {
      id: 'lanes_26',
      topic: 'lanes',
      difficulty: 3,
      q: 'At a dual-turn intersection (two lanes marked with left-turn arrows), you are in the outer (right-most) left-turn lane. Which lane must you turn into?',
      options: [
        'The inner-most left lane',
        'The corresponding outer lane (stay in your own turn lane)',
        'Either lane you prefer',
        'The curb lane on the right'
      ],
      answer: 1,
      explanation: 'In dual-turn lanes, follow the painted guide lines and stay in your corresponding lane through the entire turn—never drift into the adjacent turning lane.',
      simple: 'In dual turns, stay in your matching lane all the way around.',
      mnemonic: 'Inside turns to inside; outside turns to outside.'
    },

    // =========================================================
    // 5. PARKING & STOPPING (22 questions)
    // =========================================================
    {
      id: 'parking_01',
      topic: 'parking',
      difficulty: 1,
      q: 'How far from a fire hydrant must you park in Alberta?',
      options: [
        'At least 1.5 metres',
        'At least 3 metres',
        'At least 5 metres',
        'At least 15 metres'
      ],
      answer: 2,
      explanation: 'You must not park within 5 metres of a fire hydrant on either side so firefighters have unobstructed access.',
      simple: 'Stay at least 5 metres away from a fire hydrant.'
    },
    {
      id: 'parking_02',
      topic: 'parking',
      difficulty: 1,
      q: 'How far from a crosswalk, intersection corner, Stop sign, or Yield sign must you park?',
      options: [
        'At least 1.5 metres',
        'At least 5 metres',
        'At least 10 metres',
        'At least 15 metres'
      ],
      answer: 1,
      explanation: 'Parking within 5 metres of a crosswalk, intersection, Stop sign, or Yield sign blocks sightlines for drivers and pedestrians.',
      simple: 'Keep at least 5 metres clear of crosswalks, corners, and Stop/Yield signs.'
    },
    {
      id: 'parking_03',
      topic: 'parking',
      difficulty: 2,
      q: 'How much clearance must you leave when parking near a private driveway, garage, or alley entrance?',
      options: [
        '0.5 metres',
        '1.5 metres',
        '5 metres',
        '15 metres'
      ],
      answer: 1,
      explanation: 'Leave at least 1.5 metres of clearance from any driveway, garage, or alley entrance so vehicles can enter and exit safely.',
      simple: 'Leave at least 1.5 metres from driveways and alleys.',
      trapFeedback: {
        2: '5 metres is for fire hydrants, crosswalks, and intersections; driveways require 1.5 metres.'
      }
    },
    {
      id: 'parking_04',
      topic: 'parking',
      difficulty: 2,
      q: 'How far from the nearest rail of a railway crossing must you stay when parking?',
      options: [
        'At least 5 metres',
        'At least 10 metres',
        'At least 15 metres',
        'At least 30 metres'
      ],
      answer: 2,
      explanation: 'You must not park within 15 metres of the nearest rail of a railway crossing.',
      simple: 'Do not park within 15 metres of a railway track.'
    },
    {
      id: 'parking_05',
      topic: 'parking',
      difficulty: 2,
      q: 'When parallel parking on an Alberta street, within what maximum distance from the curb must your right-side wheels be?',
      options: [
        'Within 15 cm',
        'Within 50 cm (0.5 m)',
        'Within 1 metre',
        'Within 1.5 metres'
      ],
      answer: 1,
      explanation: 'When parallel parking, your vehicle must be parallel to the curb with its curb-side wheels within 50 cm (0.5 metres) of the curb.',
      simple: 'Parallel park within 50 cm of the curb.',
      terms: ['parallel_parking']
    },
    {
      id: 'parking_06',
      topic: 'parking',
      difficulty: 2,
      q: 'You are parking UPHILL on a street WITH a curb. Which way should you turn your front wheels?',
      options: [
        'Toward the curb (to the right)',
        'Away from the curb (to the left)',
        'Straight ahead',
        'It does not matter if the parking brake is on'
      ],
      answer: 1,
      explanation: 'When parking uphill WITH a curb, turn your front wheels AWAY from the curb (to the left). If the brakes fail, the back of the front tire rolls gently into the curb and stops the car.',
      simple: 'Uphill WITH curb = turn wheels LEFT (away from curb).'
    },
    {
      id: 'parking_07',
      topic: 'parking',
      difficulty: 2,
      q: 'You are parking DOWNHILL on a street WITH a curb. Which way should you turn your front wheels?',
      options: [
        'Away from the curb (to the left)',
        'Toward the curb (to the right)',
        'Straight ahead',
        'Opposite to the slope'
      ],
      answer: 1,
      explanation: 'When parking downhill WITH a curb, turn your front wheels TOWARD the curb (to the right) so the front tire rests against the curb if the car rolls forward.',
      simple: 'Downhill WITH curb = turn wheels RIGHT (toward curb).'
    },
    {
      id: 'parking_08',
      topic: 'parking',
      difficulty: 3,
      q: 'You are parking UPHILL on a rural road with NO curb. Which way should you turn your front wheels?',
      options: [
        'To the left (toward the road)',
        'To the right (toward the shoulder/edge of the road)',
        'Straight ahead',
        'Left if automatic, right if manual'
      ],
      answer: 1,
      explanation: 'Whenever there is NO curb—whether uphill or downhill—turn your front wheels to the RIGHT (toward the shoulder) so that if the vehicle rolls, it rolls off the roadway rather than into traffic.',
      simple: 'No curb (uphill or downhill) = always turn wheels RIGHT (toward shoulder).',
      mnemonic: 'Only Uphill WITH a Curb turns LEFT; every other hill park turns RIGHT!'
    },
    {
      id: 'parking_09',
      topic: 'parking',
      difficulty: 2,
      q: 'When parking on a two-way street, which direction must your vehicle face?',
      options: [
        'Either direction is fine',
        'The same direction as traffic on that side of the road (right side to the curb)',
        'Facing oncoming traffic',
        'At a 45-degree angle'
      ],
      answer: 1,
      explanation: 'On a two-way street, always park with the right side of your vehicle parallel to the right curb, facing the direction of traffic.',
      simple: 'Park facing the direction of traffic on your side of the street.'
    },
    {
      id: 'parking_10',
      topic: 'parking',
      difficulty: 1,
      q: 'Who is legally allowed to park in a stall marked with the International Symbol of Access (accessible parking)?',
      options: [
        'Anyone stopping for under 5 minutes',
        'Only vehicles displaying a valid accessible parking placard or licence plate',
        'Drivers over age 65 automatically',
        'Delivery vans'
      ],
      answer: 1,
      explanation: 'Accessible parking spaces are strictly reserved for vehicles displaying a valid government-issued accessible parking placard or plate.',
      simple: 'Accessible stalls require a valid placard or plate—no quick stops.'
    },
    {
      id: 'parking_11',
      topic: 'parking',
      difficulty: 2,
      q: 'Before opening your driver-side door after parallel parking on a busy street, what should you always do?',
      options: [
        'Open it quickly before cars arrive',
        'Check your mirror and do a shoulder check for oncoming cyclists and vehicles (use the "Dutch Reach")',
        'Turn on your high beams',
        'Leave the door slightly ajar first'
      ],
      answer: 1,
      explanation: 'Dooring a cyclist or having your door torn off by passing traffic is a serious hazard. Check mirrors and look over your shoulder before opening the door.',
      simple: 'Always check mirrors and shoulder-check for cyclists/cars before opening your door.'
    },
    {
      id: 'parking_12',
      topic: 'parking',
      difficulty: 1,
      q: 'When leaving a parked vehicle unattended, what must you always do?',
      options: [
        'Leave the engine running to keep the heater on',
        'Set the parking brake, shift to Park (or 1st/Reverse), stop the engine, and lock the vehicle',
        'Leave the hazard lights flashing',
        'Turn the steering wheel straight'
      ],
      answer: 1,
      explanation: 'Set the parking brake, put the transmission in Park (or Reverse/1st for manual), shut off the engine, remove the key, and lock the doors.',
      simple: 'Set parking brake, Park, engine off, key out, lock up.'
    },
    {
      id: 'parking_13',
      topic: 'parking',
      difficulty: 2,
      q: 'Where is stopping or parking strictly prohibited even without a sign?',
      options: [
        'On a residential street 10 m from a corner',
        'On a sidewalk, crosswalk, bridge, tunnel, or alongside another parked car (double parking)',
        'In front of your own house',
        'In a marked angle-parking stall'
      ],
      answer: 1,
      explanation: 'Never park or stop on a sidewalk, boulevard, crosswalk, inside an intersection, on a bridge or overpass, in a tunnel, or double-parked beside another vehicle.',
      simple: 'Never park on sidewalks, crosswalks, bridges, or double-park.'
    },
    {
      id: 'parking_14',
      topic: 'parking',
      difficulty: 2,
      q: 'When backing out of an angle-parking stall in a lot or on a street, what is the safest practice?',
      options: [
        'Rely solely on your backup camera',
        'Back slowly, look over both shoulders, and yield to pedestrians and passing traffic',
        'Reverse quickly to claim the lane',
        'Honk once and reverse at full speed'
      ],
      answer: 1,
      explanation: 'Backup cameras have blind spots on the sides. Look directly out the rear and side windows, move slowly, and yield to all traffic and pedestrians.',
      simple: 'Back slowly, look over both shoulders, and yield to pedestrians and traffic.'
    },
    {
      id: 'parking_15',
      topic: 'parking',
      difficulty: 2,
      q: 'What should you do before pulling away from the curb after being parallel parked?',
      options: [
        'Signal, check mirrors, shoulder-check left, and yield to approaching traffic',
        'Just pull out—cars behind must stop for you',
        'Turn on hazard lights and pull out',
        'Honk twice and steer left'
      ],
      answer: 0,
      explanation: 'When leaving a curb, signal left, check your mirrors, do a left shoulder check for cars or cyclists, and yield until it is safe to enter the lane.',
      simple: 'Leaving a curb: signal, mirror, shoulder check, and yield.'
    },
    {
      id: 'parking_16',
      topic: 'parking',
      difficulty: 2,
      q: 'On a one-way street, may you park on the left side of the road?',
      options: [
        'No, never',
        'Yes, unless signs prohibit it, with the left wheels within 50 cm of the left curb facing traffic',
        'Only at night',
        'Only for motorcycles'
      ],
      answer: 1,
      explanation: 'On a one-way street, parking is allowed on both the right and left sides (unless posted otherwise), as long as your vehicle faces the direction of traffic and is within 50 cm of the curb.',
      simple: 'One-way streets allow parking on either side facing traffic, unless signed otherwise.'
    },
    {
      id: 'parking_17',
      topic: 'parking',
      difficulty: 3,
      q: 'How far from a pedestrian-controlled flashing crosswalk or safety zone must you avoid parking if no sign states otherwise?',
      options: [
        'At least 1.5 metres',
        'At least 5 metres',
        'At least 15 metres',
        'At least 30 metres'
      ],
      answer: 1,
      explanation: 'Standard Alberta clearance from any crosswalk (marked or unmarked) is at least 5 metres so pedestrians remain visible to approaching drivers.',
      simple: 'Keep at least 5 m clear of any crosswalk.',
      mnemonic: '5 m rule: Fire hydrants, Crosswalks, Corners, Stop/Yield signs.'
    },
    {
      id: 'parking_18',
      topic: 'parking',
      difficulty: 2,
      q: 'If your vehicle breaks down on a highway and you must stop, where should you position it?',
      options: [
        'In the right driving lane with hazard lights on',
        'Completely off the travelled portion of the roadway onto the shoulder if possible, with hazard lights on',
        'In the median',
        'Just over a hillcrest'
      ],
      answer: 1,
      explanation: 'Move your disabled vehicle as far off the travelled roadway onto the right shoulder as possible, turn on hazard lights, and set out warning triangles/flares if available.',
      simple: 'Pull completely off the road onto the shoulder and turn on hazards.'
    },
    {
      id: 'parking_19',
      topic: 'parking',
      difficulty: 2,
      q: 'When parallel parking between two cars, what is the first step after signalling and stopping beside the front parked car?',
      options: [
        'Steer sharply left and drive forward',
        'Check traffic, shift to Reverse, and back slowly while steering toward the curb until at roughly a 45-degree angle',
        'Drive onto the sidewalk',
        'Back straight until you touch the rear car'
      ],
      answer: 1,
      explanation: 'Stop parallel to the front car about 0.5–1 m away, check all around, reverse slowly while turning the wheel right toward the curb to enter at ~45°, then straighten and swing the front in.',
      simple: 'Pull beside front car, reverse at ~45° toward curb, then straighten.'
    },
    {
      id: 'parking_20',
      topic: 'parking',
      difficulty: 3,
      q: 'You park downhill with NO curb on a gravel road. Why is turning your wheels to the RIGHT safer than leaving them straight?',
      options: [
        'It protects the tires from sunlight',
        'If the brakes fail, the vehicle rolls off onto the shoulder instead of into the traffic lane',
        'It makes the parking brake stronger',
        'It prevents gravel from hitting the windshield'
      ],
      answer: 1,
      explanation: 'Turning the wheels toward the right shoulder ensures that any unintended roll takes the vehicle away from live traffic lanes.',
      simple: 'Wheels right with no curb = car rolls off the road, not into traffic.',
      mnemonic: 'No curb? Roll to the ditch, not the lane!'
    },
    {
      id: 'parking_21',
      topic: 'parking',
      difficulty: 1,
      q: 'What does a yellow-painted curb usually indicate?',
      options: [
        'Free all-day parking',
        'No parking / loading zone or restricted clearance area',
        'Electric vehicle charging only',
        'School bus parking only'
      ],
      answer: 1,
      explanation: 'Curbs painted yellow mark areas where general parking is prohibited, such as near hydrants, corners, or loading zones.',
      simple: 'Yellow curb = no general parking.'
    },
    {
      id: 'parking_22',
      topic: 'parking',
      difficulty: 2,
      q: 'When parking in a lot, why is backing into a stall often safer than pulling in forward?',
      options: [
        'It saves fuel',
        'When leaving, you drive forward with a clear view of pedestrians and cross traffic',
        'It is legally required everywhere in Alberta',
        'It prevents flat tires'
      ],
      answer: 1,
      explanation: 'Backing in lets you exit forward into the aisle with full visibility of approaching vehicles and pedestrians.',
      simple: 'Back in when arriving so you can drive forward safely when leaving.'
    },

    // =========================================================
    // 6. CLASS 7 & GDL RULES (36 questions)
    // =========================================================
    {
      id: 'gdl_01',
      topic: 'gdl',
      difficulty: 1,
      q: 'What is the minimum age to apply for an Alberta Class 7 Learner\'s licence?',
      options: [
        '13 years old',
        '14 years old',
        '15 years old',
        '16 years old'
      ],
      answer: 1,
      explanation: 'In Alberta, you must be at least 14 years old to apply for a Class 7 Learner\'s licence (with parental/guardian consent if under 18).',
      simple: 'Minimum age for Class 7 = 14 years old.',
      terms: ['gdl']
    },
    {
      id: 'gdl_02',
      topic: 'gdl',
      difficulty: 1,
      q: 'How long must you hold a Class 7 Learner\'s licence before you are eligible to take the Class 5 road test?',
      options: [
        'At least 3 months',
        'At least 6 months',
        'At least 1 year (12 months)',
        'At least 2 years'
      ],
      answer: 2,
      explanation: 'You must hold a Class 7 Learner\'s licence for at least 1 year (and be at least 16 years old) before taking the Class 5 road test.',
      simple: 'Hold Class 7 for at least 1 year (and be 16+) before the Class 5 road test.',
      trapFeedback: {
        3: '2 years is the Class 5 GDL probationary period, whereas Class 7 must be held for at least 1 year.'
      },
      terms: ['gdl']
    },
    {
      id: 'gdl_03',
      topic: 'gdl',
      difficulty: 1,
      q: 'What is the minimum age to obtain a Class 5 GDL licence (after holding Class 7 for at least 1 year)?',
      options: [
        '14 years old',
        '15 years old',
        '16 years old',
        '18 years old'
      ],
      answer: 2,
      explanation: 'You must be at least 16 years old and have held your Class 7 licence for at least 1 year to take the Class 5 road test.',
      simple: 'Minimum age for Class 5 GDL = 16 years old.',
      terms: ['gdl']
    },
    {
      id: 'gdl_04',
      topic: 'gdl',
      difficulty: 1,
      q: 'Who is legally qualified to supervise a Class 7 Learner driver?',
      options: [
        'Any licensed driver over 16, including Class 5 GDL',
        'A person 18 years or older who holds a full (non-GDL) Class 5 or higher licence and sits in the front passenger seat',
        'Any parent, even without a licence',
        'A supervisor seated in the back seat'
      ],
      answer: 1,
      explanation: 'A Class 7 Learner must always be accompanied by a supervisor who is at least 18 years old, holds a valid full (non-GDL) Class 5 or higher licence, and sits right beside the learner in the front seat.',
      simple: 'Supervisor = 18+, full non-GDL Class 5+, seated beside you in front.',
      trapFeedback: {
        0: 'A Class 5 GDL driver cannot supervise a Class 7 Learner—the supervisor must hold a full non-GDL licence.'
      },
      terms: ['gdl']
    },
    {
      id: 'gdl_05',
      topic: 'gdl',
      difficulty: 1,
      q: 'During what hours is a Class 7 Learner prohibited from driving (even with a supervisor)?',
      options: [
        '10:00 p.m. to 6:00 a.m.',
        'Midnight (12:00 a.m.) to 5:00 a.m.',
        '11:00 p.m. to 4:00 a.m.',
        'There is no curfew if a supervisor is present'
      ],
      answer: 1,
      explanation: 'Class 7 Learner drivers are prohibited from driving between midnight (12:00 a.m.) and 5:00 a.m., even if a qualified supervisor is in the car.',
      simple: 'Class 7 curfew = no driving from midnight to 5:00 a.m.',
      terms: ['gdl']
    },
    {
      id: 'gdl_06',
      topic: 'gdl',
      difficulty: 1,
      q: 'What is the legal Blood Alcohol Concentration (BAC) limit for all GDL drivers (Class 7 and Class 5 GDL)?',
      options: [
        '0.05%',
        '0.08%',
        '0.00% (Zero tolerance)',
        '0.02%'
      ],
      answer: 2,
      explanation: 'Alberta has a strict zero alcohol and zero drug tolerance policy for all GDL drivers—your BAC must be 0.00%.',
      simple: 'GDL drivers must have 0.00 BAC (zero alcohol or drugs).',
      terms: ['bac', 'zero_tolerance']
    },
    {
      id: 'gdl_07',
      topic: 'gdl',
      difficulty: 2,
      q: 'What are the immediate penalties if a GDL driver is caught with any alcohol or drugs in their system (violating zero tolerance)?',
      options: [
        'A verbal warning only',
        '30-day licence suspension and 7-day vehicle seizure',
        '24-hour suspension only',
        '2 demerit points with no suspension'
      ],
      answer: 1,
      explanation: 'A GDL zero-tolerance violation results in an immediate 30-day driver\'s licence suspension and a 7-day vehicle seizure (plus your GDL period may be extended).',
      simple: 'GDL zero-tolerance violation = 30-day suspension + 7-day vehicle seizure.',
      terms: ['zero_tolerance', 'bac']
    },
    {
      id: 'gdl_08',
      topic: 'gdl',
      difficulty: 2,
      q: 'At how many demerit points within a 2-year period is a GDL driver\'s licence suspended?',
      options: [
        '4 demerit points',
        '8 demerit points',
        '12 demerit points',
        '15 demerit points'
      ],
      answer: 1,
      explanation: 'A GDL driver (Class 7 or Class 5 GDL) is suspended at 8 demerit points within 2 years, whereas a full non-GDL driver is suspended at 15 demerit points.',
      simple: 'GDL suspension = 8 demerits (full licence = 15 demerits).',
      trapFeedback: {
        3: '15 demerit points is the threshold for a full non-GDL licence; GDL drivers are suspended at 8 points.'
      },
      terms: ['demerit_points', 'gdl']
    },
    {
      id: 'gdl_09',
      topic: 'gdl',
      difficulty: 2,
      q: 'How many demerit points trigger a suspension for a FULL (non-GDL) Class 5 driver?',
      options: [
        '8 demerit points',
        '10 demerit points',
        '15 demerit points',
        '20 demerit points'
      ],
      answer: 2,
      explanation: 'Full non-GDL drivers face a licence suspension upon accumulating 15 or more demerit points within a 2-year period.',
      simple: 'Full licence suspension = 15 demerits in 2 years.',
      terms: ['demerit_points']
    },
    {
      id: 'gdl_10',
      topic: 'gdl',
      difficulty: 1,
      q: 'How many passengers may a Class 7 or Class 5 GDL driver carry?',
      options: [
        'Only 1 passenger',
        'No more passengers than the number of working seatbelts in the vehicle',
        'Up to 3 passengers maximum',
        'Family members only'
      ],
      answer: 1,
      explanation: 'GDL drivers may not carry more passengers than there are working seatbelts in the vehicle, and everyone must wear one.',
      simple: 'Never carry more passengers than working seatbelts.'
    },
    {
      id: 'gdl_11',
      topic: 'gdl',
      difficulty: 2,
      q: 'How many questions are on the official Alberta Class 7 knowledge test, and how many must you answer correctly to pass?',
      options: [
        '20 questions; 15 to pass',
        '30 questions; 25 to pass (83%)',
        '40 questions; 32 to pass',
        '50 questions; 45 to pass'
      ],
      answer: 1,
      explanation: 'The Alberta Class 7 knowledge test has 30 multiple-choice questions, and you need at least 25 correct answers to pass.',
      simple: '30 questions total; 25 correct needed to pass.'
    },
    {
      id: 'gdl_12',
      topic: 'gdl',
      difficulty: 2,
      q: 'What is the maximum fee an Alberta registry agent can charge for the Class 7 knowledge test?',
      options: [
        '$5 test fee only (no service charge)',
        '$5 government test fee plus a registry service charge capped at $12.60',
        '$50 flat fee',
        '$100'
      ],
      answer: 1,
      explanation: 'The Class 7 knowledge test costs $5 plus a registry agent service charge capped at $12.60 (plus GST).',
      simple: '$5 test fee + registry service charge capped at $12.60.'
    },
    {
      id: 'gdl_13',
      topic: 'gdl',
      difficulty: 2,
      q: 'If you fail the Alberta Class 7 knowledge test, how often may you re-take it?',
      options: [
        'Immediately on the same day as many times as you pay',
        'Maximum of 1 attempt per day (you must wait until the next day to try again)',
        'You must wait 30 days',
        'You must wait 6 months'
      ],
      answer: 1,
      explanation: 'You are limited to a maximum of one knowledge test attempt per day.',
      simple: 'Max 1 knowledge test attempt per day after a fail.'
    },
    {
      id: 'gdl_14',
      topic: 'gdl',
      difficulty: 2,
      q: 'What else must you pass at the registry office before receiving your Class 7 Learner\'s licence?',
      options: [
        'A parallel parking test',
        'A vision screening test and provide required ID / parental consent if under 18',
        'A highway driving test',
        'A first-aid exam'
      ],
      answer: 1,
      explanation: 'Along with passing the 30-question knowledge test, you must pass a vision screening and present valid identification (plus parent/guardian consent if under 18).',
      simple: 'Pass the knowledge test, vision screening, and bring valid ID (and parent consent if under 18).'
    },
    {
      id: 'gdl_15',
      topic: 'gdl',
      difficulty: 2,
      q: 'May a Class 7 Learner driver supervise another Class 7 Learner?',
      options: [
        'Yes, if both are 16 or older',
        'No, only a fully licensed (non-GDL) driver aged 18 or older can supervise',
        'Yes, during daylight hours',
        'Yes, on quiet residential streets'
      ],
      answer: 1,
      explanation: 'Only a driver who is at least 18 years old and holds a full, non-GDL Class 5 (or higher) licence may act as a supervising driver.',
      simple: 'No—only a 18+ full non-GDL Class 5 (or higher) driver can supervise.'
    },
    {
      id: 'gdl_16',
      topic: 'gdl',
      difficulty: 2,
      q: 'Does a Class 5 GDL driver have the midnight-to-5:00 a.m. driving curfew?',
      options: [
        'Yes, until they exit GDL',
        'No, the midnight-to-5:00 a.m. curfew applies only to Class 7 Learners',
        'Yes, on weekends only',
        'Yes, unless they have a passenger'
      ],
      answer: 1,
      explanation: 'The midnight to 5:00 a.m. curfew applies to Class 7 Learner drivers, not Class 5 GDL drivers. However, Class 5 GDL drivers still have 0.00 BAC zero tolerance and the 8-demerit limit.',
      simple: 'No curfew for Class 5 GDL (curfew is Class 7 only), but zero BAC and 8 demerits still apply.'
    },
    {
      id: 'gdl_17',
      topic: 'gdl',
      difficulty: 2,
      q: 'What is the maximum number of demerit points before a GDL driver gets a warning letter from Alberta Transportation?',
      options: [
        '1 point',
        '4 to 7 points (courtesy warning before hitting 8)',
        '12 points',
        'No warning is ever sent'
      ],
      answer: 1,
      explanation: 'When a GDL driver accumulates 4 to 7 demerit points, a warning notice is sent; reaching 8 points triggers an automatic suspension.',
      simple: 'Warning notice at 4–7 demerits; suspension at 8 demerits.'
    },
    {
      id: 'gdl_18',
      topic: 'gdl',
      difficulty: 2,
      q: 'Can a Class 7 Learner drive a motorcycle alone?',
      options: [
        'Yes, under 50 cc',
        'Only if supervised by a qualified motorcycle supervisor (18+ full Class 6) riding another motorcycle or following in a vehicle, and not between midnight and 5:00 a.m.',
        'Yes, on rural roads',
        'No, Class 7 does not allow motorcycle operation at all unless meeting specific Class 7 motorcycle conditions'
      ],
      answer: 1,
      explanation: 'A Class 7 Learner may operate a motorcycle only under the direct supervision of a 18+ full Class 6 licence holder (riding beside/behind or in a following vehicle), with no passengers and no riding midnight–5:00 a.m.',
      simple: 'Class 7 motorcycle riding requires a 18+ full Class 6 supervisor and no curfew riding.'
    },
    {
      id: 'gdl_19',
      topic: 'gdl',
      difficulty: 2,
      q: 'If a Class 7 Learner driver commits a traffic offence, who is legally responsible for the ticket and demerit points?',
      options: [
        'The supervising driver only',
        'The Class 7 Learner driver (and the supervisor can also face penalties if impaired or failing to supervise)',
        'The vehicle owner only',
        'Nobody—learners are exempt'
      ],
      answer: 1,
      explanation: 'The Class 7 driver is responsible for obeying traffic laws and receives fines/demerits for violations. The supervisor must also remain sober (below legal limits, and able to take control) and seated beside the learner.',
      simple: 'The Class 7 driver gets the ticket/demerits; the supervisor must stay sober and alert.'
    },
    {
      id: 'gdl_20',
      topic: 'gdl',
      difficulty: 3,
      q: 'Can a supervising driver sitting beside a Class 7 Learner be impaired by alcohol or drugs?',
      options: [
        'Yes, because they are not steering',
        'No—the supervisor must be fit to drive and not impaired (0.05/criminal limits apply to supervising)',
        'Only if the learner is over 16',
        'Yes, if they sit in the back seat'
      ],
      answer: 1,
      explanation: 'A supervising driver must be capable of taking control and must not be impaired by alcohol or drugs; they must also sit in the front passenger seat.',
      simple: 'The supervisor must be sober, alert, and in the front passenger seat.',
      mnemonic: 'Supervisor = Co-pilot: must be fit to take the wheel at any second.'
    },
    {
      id: 'gdl_21',
      topic: 'gdl',
      difficulty: 2,
      q: 'How long do demerit points remain on your Alberta driving record from the date of conviction?',
      options: [
        '6 months',
        '1 year',
        '2 years',
        '5 years'
      ],
      answer: 2,
      explanation: 'Demerit points stay active on your driving record for 2 years from the date of the conviction.',
      simple: 'Demerit points stay on your record for 2 years from conviction.',
      terms: ['demerit_points']
    },
    {
      id: 'gdl_22',
      topic: 'gdl',
      difficulty: 2,
      q: 'Does taking an approved Alberta Driver Education course allow a Class 7 Learner to skip the 1-year holding period?',
      options: [
        'Yes, it cuts the holding period to 6 months',
        'No, you must still hold Class 7 for at least 1 year, though driver training helps build skills and may reduce insurance',
        'Yes, you can take the road test the next day',
        'Only if you are over 18'
      ],
      answer: 1,
      explanation: 'Every Class 7 Learner must hold their licence for at least 1 full year before taking the Class 5 road test—driver education does not shorten the 1-year Class 7 period.',
      simple: 'Driver education does not shorten the 1-year Class 7 holding period.'
    },
    {
      id: 'gdl_23',
      topic: 'gdl',
      difficulty: 2,
      q: 'If your Class 7 Learner\'s licence is suspended, what happens to your 1-year holding period?',
      options: [
        'It continues counting down during the suspension',
        'The suspension period does not count toward the 1-year minimum holding requirement',
        'It is permanently cancelled',
        'It counts as double time'
      ],
      answer: 1,
      explanation: 'Any time your licence is suspended does not count toward the 1-year Class 7 holding period.',
      simple: 'Suspended time does not count toward your 1-year Class 7 requirement.'
    },
    {
      id: 'gdl_24',
      topic: 'gdl',
      difficulty: 2,
      q: 'How long is the Class 5 GDL probationary stage before a driver can exit GDL in Alberta?',
      options: [
        '6 months',
        '1 year',
        'At least 2 years (24 months), with the last 12 months suspension-free',
        '5 years'
      ],
      answer: 2,
      explanation: 'A Class 5 GDL driver must spend at least 24 months in the GDL probationary stage and be suspension-free for at least the last 12 consecutive months to exit GDL.',
      simple: 'Class 5 GDL lasts at least 2 years (with the last 12 months suspension-free).'
    },
    {
      id: 'gdl_25',
      topic: 'gdl',
      difficulty: 1,
      q: 'Must a Class 7 Learner carry their physical driver\'s licence whenever they are driving?',
      options: [
        'No, a photo on a phone is enough',
        'Yes, you must carry your valid licence at all times while driving',
        'Only on highways',
        'Only if driving alone'
      ],
      answer: 1,
      explanation: 'Every driver in Alberta must carry their valid physical driver\'s licence (plus vehicle registration and proof of insurance) whenever driving.',
      simple: 'Always carry your physical licence, registration, and insurance.'
    },
    {
      id: 'gdl_26',
      topic: 'gdl',
      difficulty: 2,
      q: 'What three documents must be in the vehicle whenever you drive in Alberta?',
      options: [
        'Passport, birth certificate, and ownership bill',
        'Valid driver\'s licence, vehicle registration, and valid proof of insurance (pink card)',
        'Driver\'s licence, high school ID, and fuel receipt',
        'Only the driver\'s licence'
      ],
      answer: 1,
      explanation: 'You must be able to produce your valid driver\'s licence, current vehicle registration, and proof of insurance upon request by a peace officer.',
      simple: 'Licence + Registration + Insurance.'
    },
    {
      id: 'gdl_27',
      topic: 'gdl',
      difficulty: 2,
      q: 'What happens if you drive without valid motor vehicle insurance in Alberta?',
      options: [
        'A $50 warning ticket',
        'Heavy mandatory fines (starting in the thousands of dollars) and potential licence suspension or jail for repeat offences',
        '1 demerit point only',
        'Nothing if you are a GDL driver'
      ],
      answer: 1,
      explanation: 'Driving without valid insurance is a serious offence in Alberta carrying massive mandatory minimum fines and possible suspension.',
      simple: 'Driving uninsured carries huge mandatory fines in Alberta.'
    },
    {
      id: 'gdl_28',
      topic: 'gdl',
      difficulty: 2,
      q: 'When you move to a new address in Alberta, within how many days must you notify a registry agent to update your driver\'s licence?',
      options: [
        'Within 7 days',
        'Within 14 days',
        'Within 90 days',
        'At your next 5-year renewal'
      ],
      answer: 1,
      explanation: 'Alberta law requires you to update your address on your driver\'s licence and registration within 14 days of moving.',
      simple: 'Report an address change within 14 days.'
    },
    {
      id: 'gdl_29',
      topic: 'gdl',
      difficulty: 3,
      q: 'What happens if a Class 7 Learner drives alone without a qualified supervisor?',
      options: [
        'A minor $25 parking ticket',
        'It is an offence resulting in a fine, demerit points, and possible suspension/impoundment',
        'Allowed if it is less than 2 km from home',
        'Allowed during daytime'
      ],
      answer: 1,
      explanation: 'Driving unsupervised as a Class 7 Learner violates your licence conditions, leading to fines, demerit points, and potential GDL suspension.',
      simple: 'Class 7 drivers must NEVER drive without a qualified supervisor.',
      mnemonic: 'Class 7 = Never Alone, Never Midnight–5 a.m., Never 0.01+ BAC.'
    },
    {
      id: 'gdl_30',
      topic: 'gdl',
      difficulty: 2,
      q: 'What does a Class 7 licence allow you to drive once you pass the knowledge test?',
      options: [
        'A commercial semi-truck',
        'A Class 5 passenger vehicle (car/light truck) or moped when accompanied by a qualified supervisor',
        'A school bus',
        'An ambulance'
      ],
      answer: 1,
      explanation: 'A Class 7 Learner\'s licence lets you learn to drive a Class 5 vehicle (two-axle car, van, or light truck) with a qualified supervisor, or a moped (at age 14+ without a supervisor).',
      simple: 'Class 7 covers Class 5 vehicles (with supervisor) and mopeds.'
    },
    {
      id: 'gdl_31',
      topic: 'gdl',
      difficulty: 3,
      q: 'What is the minimum age to ride a moped (power bicycle / limited-speed motorcycle) with a Class 7 licence in Alberta?',
      options: [
        '12 years old',
        '14 years old',
        '16 years old',
        '18 years old'
      ],
      answer: 1,
      explanation: 'At age 14, a Class 7 Learner\'s licence permits you to operate a moped (up to 50 cc / max 70 km/h) without a supervisor, though you must still obey the midnight–5 a.m. curfew and zero alcohol rules.',
      simple: 'Age 14 with Class 7 allows moped riding (still subject to curfew & 0.00 BAC).',
      mnemonic: 'Class 7 at 14: Car with supervisor, or Moped.'
    },
    {
      id: 'gdl_32',
      topic: 'gdl',
      difficulty: 2,
      q: 'If you are a Class 5 GDL driver and get suspended for reaching 8 demerit points, what happens to your GDL exit timeline?',
      options: [
        'Nothing changes',
        'You must complete another 12 consecutive suspension-free months before exiting GDL',
        'You are automatically promoted to full Class 5',
        'You lose your licence permanently'
      ],
      answer: 1,
      explanation: 'Any suspension restarts or extends the requirement to have 12 consecutive suspension-free months before you can exit the GDL program.',
      simple: 'A suspension delays exiting GDL until you have 12 suspension-free months.'
    },
    {
      id: 'gdl_33',
      topic: 'gdl',
      difficulty: 2,
      q: 'What happens if an Alberta driver refuses to provide a breath sample when lawfully demanded by police?',
      options: [
        'You only get a $100 fine',
        'It carries the same severe criminal and provincial penalties (immediate suspension and vehicle seizure) as impaired driving',
        'Police must let you go',
        'Only 2 demerit points apply'
      ],
      answer: 1,
      explanation: 'Refusing or failing to provide a breath or roadside screening sample is a Criminal Code offence with immediate provincial licence suspension and vehicle seizure.',
      simple: 'Refusing a breath test carries the same severe penalties as impaired driving.'
    },
    {
      id: 'gdl_34',
      topic: 'gdl',
      difficulty: 2,
      q: 'Are GDL drivers allowed to use hands-free Bluetooth phones?',
      options: [
        'Yes, hands-free is legal for GDL drivers, though distracted driving is still dangerous',
        'No, GDL drivers are banned from even hands-free calls',
        'Only on highways',
        'Only when stopped at red lights'
      ],
      answer: 0,
      explanation: 'Alberta\'s distracted driving law bans handheld devices for all drivers; hands-free is legally permitted, though new drivers are strongly advised to avoid phone conversations completely.',
      simple: 'Handheld devices are illegal for everyone; hands-free is legal but still distracting.'
    },
    {
      id: 'gdl_35',
      topic: 'gdl',
      difficulty: 3,
      q: 'During a Class 5 road test, can a Class 7 Learner use a vehicle with a cracked windshield that blocks the driver\'s view or broken brake lights?',
      options: [
        'Yes, if you explain it to the examiner',
        'No, the test vehicle must be safe, roadworthy, insured, and registered, or the road test will be cancelled',
        'Yes, only brake lights are checked',
        'Yes, during daylight'
      ],
      answer: 1,
      explanation: 'Your road test vehicle must be in safe mechanical condition—working lights, horn, tires, clear windshield, seatbelts, valid registration, and insurance.',
      simple: 'A road-test vehicle must be fully roadworthy, registered, and insured.',
      mnemonic: 'No cracks, no burnt bulbs, valid papers = ready for the examiner.'
    },
    {
      id: 'gdl_36',
      topic: 'gdl',
      difficulty: 2,
      q: 'If you have a medical condition that could affect your ability to drive safely, what must you do?',
      options: [
        'Keep it private unless you crash',
        'Report it to Alberta Motor Vehicles / your doctor when applying for or renewing a licence',
        'Only mention it if you fail the road test',
        'Drive only during the day without reporting'
      ],
      answer: 1,
      explanation: 'Drivers are required to declare any medical condition that may affect safe driving so appropriate assessments or restrictions can be made.',
      simple: 'Report medical conditions that could affect safe driving.'
    },
    // =========================================================
    // 7. SAFETY & DISTRACTION (30 questions)
    // =========================================================
    {
      id: 'safety_01',
      topic: 'safety',
      difficulty: 1,
      q: 'What is the penalty for distracted driving in Alberta?',
      options: [
        '$50 fine and 0 demerits',
        'Approximately $390 fine and 3 demerit points',
        '$100 fine and 1 demerit point',
        'Warning only on first offence'
      ],
      answer: 1,
      explanation: 'Alberta\'s distracted driving law carries a fine of approximately $390 (including victim surcharge) and 3 demerit points.',
      simple: 'Distracted driving = ~$390 fine + 3 demerit points.',
      terms: ['demerit_points']
    },
    {
      id: 'safety_02',
      topic: 'safety',
      difficulty: 1,
      q: 'May you legally send a quick text message while stopped at a red light?',
      options: [
        'Yes, because the vehicle is not moving',
        'No, distracted driving laws apply even when stopped at a red light or in traffic',
        'Yes, if the handbrake is pulled',
        'Only if you hold the phone below the dashboard'
      ],
      answer: 1,
      explanation: 'You are still operating a vehicle on a roadway when stopped at a red light or in a traffic jam. Holding or using a handheld device at a red light is illegal.',
      simple: 'No texting or holding a phone even when stopped at a red light.'
    },
    {
      id: 'safety_03',
      topic: 'safety',
      difficulty: 1,
      q: 'Which of the following is ALSO illegal under Alberta\'s distracted driving law?',
      options: [
        'Adjusting the windshield wipers',
        'Reading, writing, personal grooming, or entering info into a handheld GPS while driving',
        'Listening to the radio',
        'Using cruise control on a dry highway'
      ],
      answer: 1,
      explanation: 'Distracted driving includes any activity that takes your attention away from driving—such as reading, writing, grooming, or manually programming a GPS.',
      simple: 'Reading, grooming, or typing into a GPS while driving are also illegal.'
    },
    {
      id: 'safety_04',
      topic: 'safety',
      difficulty: 1,
      q: 'What is the minimum safe following distance in ideal, dry daylight conditions?',
      options: [
        '1 second',
        '2 seconds',
        '3 car lengths regardless of speed',
        '10 seconds'
      ],
      answer: 1,
      explanation: 'In ideal dry conditions, keep at least a 2-second following distance behind the vehicle ahead. Time-based distance automatically grows as your speed increases.',
      simple: 'Ideal dry conditions = at least 2 seconds behind the car ahead.',
      terms: ['following_distance']
    },
    {
      id: 'safety_05',
      topic: 'safety',
      difficulty: 2,
      q: 'How do you measure a 2-second following distance?',
      options: [
        'Estimate two car lengths',
        'Watch the vehicle ahead pass a fixed landmark, then count "one-thousand-one, one-thousand-two" before your front bumper reaches it',
        'Count two streetlights',
        'Use your odometer'
      ],
      answer: 1,
      explanation: 'Pick a fixed object (sign, pole, shadow). When the rear of the car ahead passes it, count two full seconds. If you pass it before finishing, you are too close.',
      simple: 'Use a fixed landmark and count 2 full seconds.',
      terms: ['following_distance']
    },
    {
      id: 'safety_06',
      topic: 'safety',
      difficulty: 2,
      q: 'When must you increase your following distance from 2 seconds to 4 or more seconds?',
      options: [
        'Only when driving a sports car',
        'In rain, snow, ice, fog, darkness, or when towing a trailer or following a large truck/motorcycle',
        'Only in parking lots',
        'Never—2 seconds is always enough'
      ],
      answer: 1,
      explanation: 'Poor weather, darkness, heavy loads, or following motorcycles/large trucks require 4 or more seconds of space to see and stop safely.',
      simple: 'Use 4+ seconds in bad weather, darkness, or behind trucks/motorcycles.',
      terms: ['following_distance']
    },
    {
      id: 'safety_07',
      topic: 'safety',
      difficulty: 1,
      q: 'Who must wear a seatbelt in a passenger vehicle in Alberta?',
      options: [
        'Only the driver and front passenger',
        'All occupants (driver and every passenger, front and back)',
        'Only passengers under 18',
        'Only on highways'
      ],
      answer: 1,
      explanation: 'Everyone in the vehicle must wear a properly fastened seatbelt, and the driver is legally responsible for ensuring passengers under 16 are buckled up.',
      simple: 'Every occupant must wear a seatbelt; driver is responsible for under-16s.'
    },
    {
      id: 'safety_08',
      topic: 'safety',
      difficulty: 2,
      q: 'Who is legally responsible if a 12-year-old passenger is not wearing a seatbelt?',
      options: [
        'The 12-year-old passenger only',
        'The driver',
        'The vehicle manufacturer',
        'Nobody'
      ],
      answer: 1,
      explanation: 'Drivers are legally responsible for ensuring every passenger under age 16 is properly buckled in a seatbelt or appropriate child restraint.',
      simple: 'The driver is ticketed if any passenger under 16 is unbuckled.'
    },
    {
      id: 'safety_09',
      topic: 'safety',
      difficulty: 2,
      q: 'What is the safest and correct way to wear a lap-and-shoulder seatbelt?',
      options: [
        'Tuck the shoulder belt under your arm for comfort',
        'Lap belt low and snug across the hips; shoulder belt across the centre of the chest and shoulder',
        'Recline the seat far back',
        'Wear only the lap belt'
      ],
      answer: 1,
      explanation: 'The lap belt must sit low across your hip bones (not your stomach), and the shoulder belt must rest across your collarbone and chest—never under your arm or behind your back.',
      simple: 'Lap belt low on hips; shoulder belt across chest and collarbone.'
    },
    {
      id: 'safety_10',
      topic: 'safety',
      difficulty: 2,
      q: 'Where is the safest place in a vehicle for infants and young children in car seats?',
      options: [
        'In the front passenger seat with the airbag on',
        'Properly secured in an approved child seat in the back seat (rear-facing as long as possible for infants)',
        'Held on an adult\'s lap in the back seat',
        'In the cargo area of an SUV'
      ],
      answer: 1,
      explanation: 'Children under 13 are safest in the back seat, and infants/toddlers must be in properly installed rear-facing or forward-facing child safety seats (never in front of an active airbag).',
      simple: 'Keep children in approved car seats in the back seat, away from front airbags.'
    },
    {
      id: 'safety_11',
      topic: 'safety',
      difficulty: 2,
      q: 'How far from the centre of the steering wheel should your chest be positioned to stay safe if the airbag deploys?',
      options: [
        'At least 5 cm (2 inches)',
        'At least 25 cm (10 inches)',
        'At least 60 cm (24 inches)',
        'Distance does not matter'
      ],
      answer: 1,
      explanation: 'Airbags inflate with tremendous force in milliseconds. Keep at least 25 cm (10 inches) between your breastbone and the steering wheel hub, and hold the wheel at 9 and 3 (or 8 and 4).',
      simple: 'Sit at least 25 cm (10 in) back from the steering wheel airbag.'
    },
    {
      id: 'safety_12',
      topic: 'safety',
      difficulty: 2,
      q: 'How should a head restraint (headrest) be adjusted to protect against whiplash in a rear-end collision?',
      options: [
        'As low as possible',
        'So the centre of the restraint is level with the top of your ears / back of your head, close behind your head',
        'Tilted backward away from your head',
        'Removed for better rear visibility'
      ],
      answer: 1,
      explanation: 'Properly adjust your head restraint so its top is at least level with the top of your head (centre aligned with the back of your head/ears) and within a few centimetres of your head.',
      simple: 'Align the head restraint with the back of your head/ears to prevent whiplash.'
    },
    {
      id: 'safety_13',
      topic: 'safety',
      difficulty: 2,
      q: 'When are you legally required to turn on your vehicle\'s headlights in Alberta?',
      options: [
        'Only after midnight',
        'From 30 minutes after sunset until 30 minutes before sunrise, or whenever visibility is under 150 metres',
        'Only on rural highways',
        'Daytime running lights are enough at night'
      ],
      answer: 1,
      explanation: 'Headlights (and tail lights) must be on from 30 minutes after sunset to 30 minutes before sunrise, and anytime weather or fog reduces visibility below 150 metres.',
      simple: 'Headlights on: 30 min after sunset to 30 min before sunrise, or visibility < 150 m.'
    },
    {
      id: 'safety_14',
      topic: 'safety',
      difficulty: 2,
      q: 'Within what distance must you dim your high-beam headlights to low beams for an ONCOMING vehicle?',
      options: [
        'Within 50 metres',
        'Within 150 metres',
        'Within 300 metres',
        'Within 500 metres'
      ],
      answer: 2,
      explanation: 'Dim your high beams to low beams within 300 metres of an approaching (oncoming) vehicle so you do not blind the other driver.',
      simple: 'Dim high beams within 300 m of oncoming traffic.',
      trapFeedback: {
        1: '150 metres is for following behind another vehicle; oncoming traffic requires 300 metres.'
      }
    },
    {
      id: 'safety_15',
      topic: 'safety',
      difficulty: 2,
      q: 'Within what distance must you dim your high-beam headlights when FOLLOWING behind another vehicle?',
      options: [
        'Within 30 metres',
        'Within 150 metres',
        'Within 300 metres',
        'High beams are fine when following'
      ],
      answer: 1,
      explanation: 'Switch from high beams to low beams when you are within 150 metres behind another vehicle so your lights do not glare in their mirrors.',
      simple: 'Dim high beams within 150 m when following another vehicle.',
      mnemonic: '300 m facing them (twice the combined speed), 150 m behind them.'
    },
    {
      id: 'safety_16',
      topic: 'safety',
      difficulty: 2,
      q: 'What does "overdriving your headlights" mean at night?',
      options: [
        'Using high beams in the city',
        'Driving so fast that your stopping distance is longer than the distance your headlights illuminate',
        'Forgetting to turn on your interior dome light',
        'Having misaligned fog lights'
      ],
      answer: 1,
      explanation: 'If you cannot stop within the stretch of road lit by your headlights, you are overdriving your headlights and will not be able to stop in time for a dark hazard.',
      simple: 'Overdriving headlights = going too fast to stop within what your lights show.',
      terms: ['overdriving_headlights']
    },
    {
      id: 'safety_17',
      topic: 'safety',
      difficulty: 2,
      q: 'If an oncoming driver fails to dim their high beams at night, where should you look?',
      options: [
        'Stare directly into their headlights to warn them',
        'Look toward the right edge of your lane / white edge line until they pass',
        'Close your eyes briefly',
        'Turn off your own headlights'
      ],
      answer: 1,
      explanation: 'Avoid looking directly at oncoming bright headlights. Glance toward the right edge line of your lane to keep your bearings without losing night vision.',
      simple: 'Look toward the right edge of your lane if oncoming lights are blinding.'
    },
    {
      id: 'safety_18',
      topic: 'safety',
      difficulty: 2,
      q: 'Why are Daytime Running Lights (DRLs) NOT sufficient for driving at night or in heavy fog?',
      options: [
        'DRLs use too much battery',
        'DRLs do not turn on your rear tail lights, leaving your car invisible from behind',
        'DRLs are brighter than high beams',
        'DRLs only work in summer'
      ],
      answer: 1,
      explanation: 'Many vehicles with DRLs leave the rear tail lights and dashboard off. Always turn your full headlight switch ON at dusk, night, and in fog or snow.',
      simple: 'DRLs often leave rear tail lights OFF—always switch full headlights ON.'
    },
    {
      id: 'safety_19',
      topic: 'safety',
      difficulty: 2,
      q: 'What is the only effective cure for driver fatigue on a long trip?',
      options: [
        'Opening a window and playing loud music',
        'Pulling over to a safe place and sleeping / resting, or switching drivers',
        'Drinking a cup of coffee and speeding up',
        'Chewing gum'
      ],
      answer: 1,
      explanation: 'Fresh air, loud music, and caffeine only mask drowsiness briefly. The only real cure for fatigue is pulling off the road safely to rest or sleep.',
      simple: 'Only sleep/rest cures fatigue—pull over safely.'
    },
    {
      id: 'safety_20',
      topic: 'safety',
      difficulty: 2,
      q: 'How does cannabis (marijuana) or prescription/over-the-counter medication affect driving?',
      options: [
        'Cannabis makes drivers safer because they drive slower',
        'Drugs—including cannabis and drowsy medications—impair reaction time, judgement, and coordination, and driving impaired is illegal',
        'Only illegal street drugs affect driving',
        'Coffee cancels out cannabis impairment'
      ],
      answer: 1,
      explanation: 'Cannabis, illegal drugs, and even some prescription or allergy medications slow reaction time and impair judgement. Drug-impaired driving carries the same criminal penalties as alcohol impairment.',
      simple: 'Cannabis and drowsy meds impair driving just like alcohol.'
    },
    {
      id: 'safety_21',
      topic: 'safety',
      difficulty: 2,
      q: 'If you are involved in a collision with injuries or combined property damage over $5,000 in Alberta, what must you do?',
      options: [
        'Leave a note and drive home',
        'Stop, render assistance, exchange information, and report the collision to police',
        'Only report it if your car cannot move',
        'Wait 30 days to file a report'
      ],
      answer: 1,
      explanation: 'In Alberta, you must stop at the scene of any collision, help anyone injured, exchange licence/insurance/registration details, and report to police if anyone is injured, a driver fails to provide info, or total damage appears to exceed $5,000.',
      simple: 'Stop, help injured people, exchange info, and report injuries or >$5,000 damage to police.'
    },
    {
      id: 'safety_22',
      topic: 'safety',
      difficulty: 2,
      q: 'What should you do if a tire suddenly blows out while you are driving?',
      options: [
        'Slam hard on the brakes immediately',
        'Grip the steering wheel firmly, ease off the accelerator, steer straight, and brake gently once slowed',
        'Turn sharply toward the ditch',
        'Shift into Reverse'
      ],
      answer: 1,
      explanation: 'Hard braking during a blowout can throw the vehicle into a spin. Hold the wheel firmly, take your foot off the gas, let the car slow down, and guide it safely onto the shoulder.',
      simple: 'Blowout: grip wheel, ease off gas, do NOT slam brakes, steer gently to shoulder.'
    },
    {
      id: 'safety_23',
      topic: 'safety',
      difficulty: 3,
      q: 'If your right-side tires drop off the paved edge onto a lower gravel shoulder, what is the safest recovery?',
      options: [
        'Jerking the steering wheel hard left immediately',
        'Grip the wheel, ease off the gas, straddle the edge while slowing down, then steer smoothly back onto the pavement',
        'Slam the brakes at highway speed',
        'Accelerate sharply'
      ],
      answer: 1,
      explanation: 'Yanking the wheel left against a pavement lip can launch your car across into oncoming traffic. Ease off the gas, keep wheels straight along the edge until slowed, then turn gently back onto the road.',
      simple: 'Off-road recovery: ease off gas, slow down straight, then steer gently back.',
      mnemonic: 'Never yank against the lip—slow straight, then gentle clip.'
    },
    {
      id: 'safety_24',
      topic: 'safety',
      difficulty: 2,
      q: 'What is "defensive driving"?',
      options: [
        'Driving aggressively to protect your lane',
        'Anticipating hazards, scanning ahead, and leaving space so you can avoid crashes caused by other people\'s mistakes',
        'Driving 20 km/h under every speed limit',
        'Never changing lanes'
      ],
      answer: 1,
      explanation: 'Defensive driving means scanning far ahead (12–15 seconds in town), checking mirrors regularly, and keeping an escape route and space cushion around your car.',
      simple: 'Defensive driving = scan ahead, anticipate mistakes, keep space.'
    },
    {
      id: 'safety_25',
      topic: 'safety',
      difficulty: 2,
      q: 'How far ahead should you scan down the road in urban driving?',
      options: [
        'Just the bumper of the car ahead',
        'About 1 to 1.5 blocks (12–15 seconds ahead)',
        'Only 5 metres ahead',
        'Only at traffic lights'
      ],
      answer: 1,
      explanation: 'Looking 12 to 15 seconds ahead (about 1–1.5 city blocks, or further on highways) gives you early warning of brake lights, pedestrians, and lane closures.',
      simple: 'Scan 12–15 seconds ahead (~1–1.5 city blocks).'
    },
    {
      id: 'safety_26',
      topic: 'safety',
      difficulty: 2,
      q: 'How often should you check your mirrors while driving?',
      options: [
        'Only when reversing',
        'Every 5 to 8 seconds, and before braking or changing speed/direction',
        'Once every 5 minutes',
        'Only on freeways'
      ],
      answer: 1,
      explanation: 'Checking your mirrors every 5–8 seconds keeps you aware of vehicles approaching from behind or sitting in your blind spots.',
      simple: 'Check mirrors every 5–8 seconds and before any speed or lane change.'
    },
    {
      id: 'safety_27',
      topic: 'safety',
      difficulty: 3,
      q: 'If another driver displays road rage (tailgating, yelling, or trying to cut you off), what is the safest response?',
      options: [
        'Brake-check them or speed up to block them',
        'Avoid eye contact, stay calm, let them pass safely, and do not engage',
        'Honk repeatedly and gesture back',
        'Follow them to their destination'
      ],
      answer: 1,
      explanation: 'Never escalate road rage. Avoid eye contact, move over safely to let an aggressive driver pass, and if threatened, drive to a public place or police station.',
      simple: 'Stay calm, avoid eye contact, and let aggressive drivers pass.',
      mnemonic: 'No eye contact, no gestures—let the angry driver go.'
    },
    {
      id: 'safety_28',
      topic: 'safety',
      difficulty: 2,
      q: 'What should you do if your vehicle\'s brakes suddenly fail while driving?',
      options: [
        'Turn off the ignition immediately (which locks the steering)',
        'Pump the brake pedal (for non-ABS), shift to a lower gear, and apply the parking brake gently while looking for a safe escape path',
        'Jump out of the moving car',
        'Shift into Park at highway speed'
      ],
      answer: 1,
      explanation: 'Pump the brakes to build hydraulic pressure, downshift to use engine braking, gently apply the parking brake (ready to release if wheels lock), and steer toward a safe runoff area.',
      simple: 'Pump brakes, downshift, use parking brake gently, never turn off ignition while moving.'
    },
    {
      id: 'safety_29',
      topic: 'safety',
      difficulty: 2,
      q: 'Where should you hold the steering wheel on modern airbag-equipped vehicles?',
      options: [
        'At 12 o\'clock with one hand',
        'At the 9 and 3 o\'clock (or 8 and 4 o\'clock) positions with thumbs resting on the rim',
        'At the bottom with palms',
        'Inside the spokes'
      ],
      answer: 1,
      explanation: 'Holding at 9 and 3 (or 8 and 4) gives strong steering control and keeps your arms out of the path of a deploying steering-wheel airbag.',
      simple: 'Hold the steering wheel at 9 and 3 (or 8 and 4).'
    },
    {
      id: 'safety_30',
      topic: 'safety',
      difficulty: 3,
      q: 'Why is it dangerous to carry unrestrained heavy items (like tools or backpacks) on the rear parcel shelf or loose in the cabin?',
      options: [
        'They block the radio antenna',
        'In a sudden stop or crash, loose objects become high-speed projectiles that can seriously injure occupants',
        'They void your car insurance automatically',
        'They damage the air conditioning'
      ],
      answer: 1,
      explanation: 'In a 50 km/h crash, a loose object keeps moving at 50 km/h and strikes occupants with many times its resting weight. Secure cargo in the trunk.',
      simple: 'Secure loose items in the trunk so they don\'t become projectiles in a crash.',
      mnemonic: 'Loose cargo flies at crash speed—trunk it!'
    },

    // =========================================================
    // 8. SHARING THE ROAD (30 questions)
    // =========================================================
    {
      id: 'sharing_01',
      topic: 'sharing',
      difficulty: 1,
      q: 'On roadways, what legal status do cyclists have in Alberta?',
      options: [
        'They must always ride on the sidewalk',
        'They have the same rights and responsibilities as motor vehicle drivers',
        'They must yield to cars at all times even when going straight',
        'They are not allowed on city streets'
      ],
      answer: 1,
      explanation: 'Cyclists are legal road users with the same rights and duties as motor vehicles—they must obey signs/lights and drivers must share the lane safely.',
      simple: 'Cyclists have the same rights and duties as drivers.'
    },
    {
      id: 'sharing_02',
      topic: 'sharing',
      difficulty: 2,
      q: 'How much side clearance should you leave when passing a cyclist?',
      options: [
        '30 cm is enough',
        'At least 1 metre on roads up to 60 km/h, and at least 1.5 metres on roads over 60 km/h (or change lanes)',
        'Only 0.5 metres',
        'Pass within the same lane at full speed'
      ],
      answer: 1,
      explanation: 'Give cyclists generous room—at least 1 metre at speeds of 60 km/h or less, and 1.5 metres or more at higher speeds—because wind gusts or potholes can make a cyclist swerve.',
      simple: 'Give cyclists >= 1 m clearance (1.5 m+ over 60 km/h).'
    },
    {
      id: 'sharing_03',
      topic: 'sharing',
      difficulty: 2,
      q: 'You are preparing to turn right across a bicycle lane or beside a cyclist riding straight ahead. What must you do?',
      options: [
        'Speed up and cut sharply in front of the cyclist',
        'Yield to the cyclist, signal, check your right blind spot, and turn behind them',
        'Honk so the cyclist stops',
        'Drive in the bike lane for 200 m'
      ],
      answer: 1,
      explanation: 'Never "right-hook" a cyclist by turning across their path. Check your right mirror and blind spot, yield to the cyclist, and complete your turn behind them.',
      simple: 'Check your right blind spot and yield to cyclists before turning right.'
    },
    {
      id: 'sharing_04',
      topic: 'sharing',
      difficulty: 1,
      q: 'How much lane space is a motorcycle legally entitled to?',
      options: [
        'Half a lane—cars may share the lane beside them',
        'The full width of the lane, just like a car',
        'Only the shoulder',
        'Only the far-right edge'
      ],
      answer: 1,
      explanation: 'Motorcycles are entitled to the full width of a traffic lane. Never try to squeeze past a motorcycle inside the same lane.',
      simple: 'A motorcycle gets a full lane—never share a lane with one.'
    },
    {
      id: 'sharing_05',
      topic: 'sharing',
      difficulty: 2,
      q: 'Why is it easy to misjudge the speed and distance of an approaching motorcycle?',
      options: [
        'Motorcycles are always speeding',
        'Their smaller profile makes them look farther away and slower than they actually are',
        'Motorcycles have brighter headlights',
        'They cannot use turn signals'
      ],
      answer: 1,
      explanation: 'Because motorcycles are narrow, our eyes often overestimate their distance and underestimate their speed. Take an extra second to look before turning left in front of one.',
      simple: 'Motorcycles look farther away than they are—double-check before turning.'
    },
    {
      id: 'sharing_06',
      topic: 'sharing',
      difficulty: 2,
      q: 'When following a motorcycle, why should you leave a longer following distance (at least 3–4 seconds)?',
      options: [
        'Motorcycles can stop much faster than cars, and riders may swerve suddenly for potholes or gravel',
        'Motorcycle exhaust is loud',
        'Motorcycles have no brake lights',
        'It is illegal to follow closer than 100 m'
      ],
      answer: 0,
      explanation: 'Motorcycles can decelerate quickly, and riders often brake using engine downshifting without always lighting the brake light right away. Extra space protects both of you.',
      simple: 'Leave extra space behind motorcycles—they stop fast and swerve around hazards.'
    },
    {
      id: 'sharing_07',
      topic: 'sharing',
      difficulty: 1,
      q: 'Where are the main blind spots ("No-Zones") around a large semi-truck?',
      options: [
        'Only directly behind the trailer',
        'Directly in front, directly behind, and along both sides (especially the right side)',
        'Only on the roof',
        'Large trucks have no blind spots because of extra mirrors'
      ],
      answer: 1,
      explanation: 'Large commercial trucks have huge blind spots in front, behind, and along both sides. A good rule: if you cannot see the truck driver\'s face in their side mirror, they cannot see you.',
      simple: 'If you can\'t see the truck driver\'s mirrors, they can\'t see you.',
      terms: ['blind_spot']
    },
    {
      id: 'sharing_08',
      topic: 'sharing',
      difficulty: 2,
      q: 'You see a large truck signalling to make a RIGHT turn at a city intersection, and it swings slightly left first. Why?',
      options: [
        'The driver is confused and turning left',
        'Long trucks need extra room to swing wide so the rear trailer wheels do not climb the curb',
        'The truck is parking',
        'You should squeeze into the gap on the truck\'s right'
      ],
      answer: 1,
      explanation: 'Never squeeze into the space on the right side of a turning truck! The trailer tracks inside the cab\'s path and will crush any vehicle beside it.',
      simple: 'Never squeeze up the right side of a right-turning truck.'
    },
    {
      id: 'sharing_09',
      topic: 'sharing',
      difficulty: 2,
      q: 'Why should you avoid cutting directly in front of a large truck after passing it?',
      options: [
        'Trucks have much longer stopping distances than passenger cars',
        'Trucks accelerate faster than cars',
        'It blocks your radio',
        'Trucks are not allowed to brake'
      ],
      answer: 0,
      explanation: 'Loaded trucks weigh tens of thousands of kilograms and need far more distance to stop. Wait until you see the truck\'s full front in your rear-view mirror before pulling back in.',
      simple: 'Give trucks plenty of room before pulling in front—they need much longer to stop.'
    },
    {
      id: 'sharing_10',
      topic: 'sharing',
      difficulty: 2,
      q: 'What does a fluorescent orange triangle with a red border mounted on the back of a vehicle mean?',
      options: [
        'Oversize load over 120 km/h',
        'Slow-moving vehicle travelling at 40 km/h or less (such as farm equipment or road machinery)',
        'Emergency vehicle',
        'Student driver'
      ],
      answer: 1,
      explanation: 'The Slow-Moving Vehicle sign warns you that the vehicle ahead travels at 40 km/h or less. Slow down immediately—you will close the gap much faster than expected.',
      simple: 'Orange-red triangle = slow-moving vehicle (<= 40 km/h).'
    },
    {
      id: 'sharing_11',
      topic: 'sharing',
      difficulty: 2,
      q: 'How should you drive when passing a person riding a horse or a horse-drawn carriage on a rural road?',
      options: [
        'Honk to warn the horse and pass fast',
        'Slow down, leave wide clearance, and avoid honking or revving your engine so you do not startle the horse',
        'Flash your high beams',
        'Pass closely at 100 km/h'
      ],
      answer: 1,
      explanation: 'Horses can spook easily from loud horns, engine noise, or close passing. Slow down, give plenty of room, and pass quietly.',
      simple: 'Slow down, give wide space, and never honk near horses.'
    },
    {
      id: 'sharing_12',
      topic: 'sharing',
      difficulty: 1,
      q: 'What should you do when you see a pedestrian using a white cane or a guide dog near a roadway?',
      options: [
        'Honk gently to let them know you are there',
        'Exercise extra caution, yield the right-of-way, and give them plenty of time and space to cross safely',
        'Wave them across from inside your car',
        'Drive past slowly before they step off'
      ],
      answer: 1,
      explanation: 'A white cane or guide dog indicates a person who is blind or visually impaired. Always yield completely, do not honk (which can startle or disorient), and wait patiently.',
      simple: 'Yield fully to pedestrians with a white cane or guide dog; never honk.'
    },
    {
      id: 'sharing_13',
      topic: 'sharing',
      difficulty: 2,
      q: 'Which direction should pedestrians walk on a rural road where there are no sidewalks?',
      options: [
        'On the right side with traffic',
        'On the left side facing oncoming traffic',
        'In the middle of the lane',
        'It does not matter'
      ],
      answer: 1,
      explanation: 'Pedestrians without sidewalks walk on the left shoulder facing oncoming traffic so they can see approaching vehicles. As a driver, watch for them on your right.',
      simple: 'Pedestrians walk facing traffic; watch for them on your right shoulder.'
    },
    {
      id: 'sharing_14',
      topic: 'sharing',
      difficulty: 2,
      q: 'What should you watch for when driving past a row of parked cars on a residential or commercial street?',
      options: [
        'Only the traffic light ahead',
        'Sudden opening car doors, exhaust/reverse lights of cars pulling out, and pedestrians stepping between vehicles',
        'Only other moving cars',
        'Speed limit signs only'
      ],
      answer: 1,
      explanation: 'Look for drivers inside parked cars, front wheels turned toward the road, brake/reverse lights, and children or pedestrians stepping out between parked vehicles.',
      simple: 'Watch parked cars for brake/reverse lights, turned wheels, opening doors, and pedestrians.'
    },
    {
      id: 'sharing_15',
      topic: 'sharing',
      difficulty: 2,
      q: 'When approaching a snowplow or highway maintenance truck with flashing amber/blue lights on a highway, what should you do?',
      options: [
        'Follow closely in its snow cloud',
        'Keep a safe distance back, never pass on the right of a plow, and pass only when you have clear visibility',
        'Pass on the shoulder',
        'Flash your lights to make it pull over'
      ],
      answer: 1,
      explanation: 'Snowplows throw up blinding snow clouds and have wide wing blades that can extend into adjacent lanes. Stay well back and only pass on the left when clearly safe.',
      simple: 'Stay well back from snowplows and never pass through their snow cloud or on the right.'
    },
    {
      id: 'sharing_16',
      topic: 'sharing',
      difficulty: 2,
      q: 'In rural Alberta, when are wildlife collisions (deer, moose, elk) most likely to occur?',
      options: [
        'At noon on sunny days',
        'At dawn, dusk, and during the night',
        'Only in winter',
        'Only inside cities'
      ],
      answer: 1,
      explanation: 'Wildlife are most active around dawn, dusk, and nighttime. Watch roadside ditches for glowing eyes, and remember deer often travel in groups—if one crosses, others may follow.',
      simple: 'Wildlife are most active at dawn, dusk, and night—expect more than one deer.'
    },
    {
      id: 'sharing_17',
      topic: 'sharing',
      difficulty: 3,
      q: 'A deer suddenly jumps onto the highway directly in front of your car at 100 km/h. What is generally safer than swerving sharply into the ditch or oncoming lane?',
      options: [
        'Swerve hard into the oncoming lane',
        'Brake firmly in a straight line while keeping control of your vehicle',
        'Accelerate to hit it harder',
        'Turn off your headlights'
      ],
      answer: 1,
      explanation: 'Violent swerving at highway speed often causes rollover crashes or head-on collisions with oncoming traffic, which are far deadlier than braking straight.',
      simple: 'Brake firmly in a straight line rather than swerving into oncoming traffic or a ditch.',
      mnemonic: 'Brake straight, don\'t swerve into a worse crash.'
    },
    {
      id: 'sharing_18',
      topic: 'sharing',
      difficulty: 2,
      q: 'On a multi-lane road, a streetcar or LRT train is approaching a grade crossing with flashing red lights and bells. What must you do?',
      options: [
        'Speed across before the gates drop',
        'Stop at least 5 metres from the nearest rail or behind the stop line/gate until lights and bells stop',
        'Drive around the lowered gate if you do not see the train yet',
        'Yield only to freight trains'
      ],
      answer: 1,
      explanation: 'LRT trains and freight trains cannot swerve and take huge distances to stop. Never drive around lowered crossing gates or ignore flashing red railway signals.',
      simple: 'Always stop for flashing railway/LRT signals and never go around gates.'
    },
    {
      id: 'sharing_19',
      topic: 'sharing',
      difficulty: 2,
      q: 'Why do cyclists sometimes ride near the centre of a narrow lane ("taking the lane")?',
      options: [
        'To annoy drivers',
        'To avoid roadside hazards (grates, glass, car doors) or when the lane is too narrow to share safely',
        'Because they forgot the rules',
        'Only when turning right'
      ],
      answer: 1,
      explanation: 'Cyclists may legally take the centre of a narrow lane to stay visible and avoid door zones, potholes, or storm grates. Wait until it is safe to change lanes to pass.',
      simple: 'Cyclists may take the lane for safety; wait and change lanes to pass.'
    },
    {
      id: 'sharing_20',
      topic: 'sharing',
      difficulty: 2,
      q: 'When turning left at a green light, you check oncoming cars and start to turn, but notice a pedestrian stepping into the crosswalk on the street you are entering. Who goes first?',
      options: [
        'You, because you have a green light',
        'The pedestrian—always yield to pedestrians in the crosswalk',
        'Whoever reaches the painted line first',
        'Honk so they stop'
      ],
      answer: 1,
      explanation: 'Turning drivers on a green light must yield to pedestrians legally crossing on the walk signal or inside the crosswalk.',
      simple: 'Always yield to pedestrians in the crosswalk when turning.'
    },
    {
      id: 'sharing_21',
      topic: 'sharing',
      difficulty: 2,
      q: 'What should you do when passing a parked emergency vehicle, tow truck, or highway maintenance vehicle with flashing lights on a two-lane highway?',
      options: [
        'Maintain 100 km/h',
        'Slow to 60 km/h (or the posted limit if lower) and give as much space as safely possible',
        'Stop completely and wait for them to leave',
        'Honk to greet the worker'
      ],
      answer: 1,
      explanation: 'Alberta\'s Move-Over rule requires slowing to 60 km/h (or lower if posted) in the adjacent lane and moving over when safe to protect roadside workers.',
      simple: 'Slow to 60 km/h (or lower if posted) and give extra room.',
      terms: ['move_over_law']
    },
    {
      id: 'sharing_22',
      topic: 'sharing',
      difficulty: 2,
      q: 'Why do large trucks create strong wind turbulence when you pass them on the highway?',
      options: [
        'Their tires are flat',
        'Air pushed aside by the large trailer can nudge your car sideways as you pass the cab',
        'They use jet engines',
        'It only happens in tunnels'
      ],
      answer: 1,
      explanation: 'Keep both hands firmly on the wheel when passing large trucks in windy conditions so air blasts do not push your vehicle out of its lane.',
      simple: 'Grip the wheel firmly when passing large trucks due to wind gusts.'
    },
    {
      id: 'sharing_23',
      topic: 'sharing',
      difficulty: 3,
      q: 'When you are behind a large truck stopped on an uphill grade at a traffic light, why should you leave extra space?',
      options: [
        'The truck might roll backward slightly before its clutch engages',
        'The truck will turn left automatically',
        'You save fuel',
        'It is illegal to stop within 50 m of a truck'
      ],
      answer: 0,
      explanation: 'Heavy manual-transmission trucks can roll back a metre or two when starting on an uphill slope. Leaving extra room protects your front bumper and keeps you visible in their mirrors.',
      simple: 'Leave extra space behind trucks on hills in case they roll back.',
      mnemonic: 'Uphill truck = possible rollback; leave a buffer.'
    },
    {
      id: 'sharing_24',
      topic: 'sharing',
      difficulty: 1,
      q: 'When children are playing near the street or bouncing a ball on the sidewalk, what should you expect?',
      options: [
        'They will always look both ways',
        'A child may dart suddenly into the road after the ball without looking',
        'Parents are always holding their hands',
        'They will wait at the curb'
      ],
      answer: 1,
      explanation: 'Children are unpredictable and focused on play, not traffic. Slow down, cover the brake, and be ready to stop instantly.',
      simple: 'Expect children near streets to dart out suddenly; slow down and cover the brake.'
    },
    {
      id: 'sharing_25',
      topic: 'sharing',
      difficulty: 2,
      q: 'How should you share the road with a motorcycle travelling in a staggered formation with another motorcycle?',
      options: [
        'Split between the two motorcycles',
        'Treat the group as vehicles occupying the full lane and pass only when you can safely pass in the adjacent lane',
        'Pass them on the right shoulder',
        'Tailgate the rear rider'
      ],
      answer: 1,
      explanation: 'Never ride or drive between motorcycles in a group. Change lanes completely to pass them safely.',
      simple: 'Never split between motorcycles; pass in a separate lane.'
    },
    {
      id: 'sharing_26',
      topic: 'sharing',
      difficulty: 2,
      q: 'What does a flashing green light on a volunteer firefighter\'s personal vehicle or municipal vehicle in some jurisdictions mean? In Alberta, what lights do emergency vehicles use?',
      options: [
        'Emergency vehicles in Alberta use flashing red (and/or blue/white) lights and sirens; always yield right-of-way',
        'Emergency vehicles only use purple lights',
        'You do not need to yield unless you see a fire truck',
        'Flashing amber means pull over and stop'
      ],
      answer: 0,
      explanation: 'Police, fire, and ambulance vehicles use flashing red (and blue for police) lights and sirens. Yield immediately by pulling right and stopping.',
      simple: 'Yield immediately to emergency vehicles with flashing red/blue lights and sirens.'
    },
    {
      id: 'sharing_27',
      topic: 'sharing',
      difficulty: 2,
      q: 'If a cyclist extends their left arm straight out, or extends their left arm bent downward, what are they signalling?',
      options: [
        'Straight out = left turn; bent downward = slowing or stopping',
        'Straight out = right turn; bent downward = speeding up',
        'They are waving hello',
        'They have a flat tire'
      ],
      answer: 0,
      explanation: 'Cyclists use the same standard arm signals: left arm straight out = left turn; left arm bent up (or right arm straight out) = right turn; left arm bent down = stopping/slowing.',
      simple: 'Left arm out = left turn; left arm down = stopping; left arm up or right arm out = right turn.'
    },
    {
      id: 'sharing_28',
      topic: 'sharing',
      difficulty: 2,
      q: 'When approaching a pedestrian crosswalk on a sunny day with low glare, what makes it harder to spot pedestrians?',
      options: [
        'Sun glare and A-pillar blind spots near the windshield corners',
        'Painted white lines',
        'Traffic signs',
        'Sidewalks'
      ],
      answer: 0,
      explanation: 'The front roof pillars (A-pillars) and sun glare can hide a walking pedestrian. Lean slightly to look around your A-pillars when approaching crosswalks and turns.',
      simple: 'Look around your windshield A-pillars and through sun glare at crosswalks.'
    },
    {
      id: 'sharing_29',
      topic: 'sharing',
      difficulty: 3,
      q: 'You see a school bus stopped with alternating flashing red lights on a road with a painted double-yellow line (NO raised median or ditch). Must oncoming traffic stop?',
      options: [
        'No, a double yellow line counts as a divided highway',
        'Yes—oncoming traffic MUST stop at least 20 m away because a painted line is NOT a physical median',
        'Only if children are crossing',
        'Only during school hours'
      ],
      answer: 1,
      explanation: 'Only a physical median (raised concrete, guardrail, or wide grassy/depressed strip) exempts oncoming traffic. Painted lines do not separate a highway—both directions must stop.',
      simple: 'Painted lines are NOT a median—both directions must stop 20 m from the bus.',
      mnemonic: 'Physical barrier = oncoming goes; Paint only = everyone stops!',
      terms: ['median']
    },
    {
      id: 'sharing_30',
      topic: 'sharing',
      difficulty: 2,
      q: 'When backing out of a parking space in a busy shopping centre lot, who should you watch most closely?',
      options: [
        'Only other cars',
        'Pedestrians (especially small children who may be below your rear window), shopping carts, and cross-traffic',
        'Only the curb',
        'Only vehicles in front of you'
      ],
      answer: 1,
      explanation: 'Parking lots have high pedestrian traffic, and small children can be invisible behind a trunk or SUV tailgate. Walk around your car before getting in and back slowly.',
      simple: 'Walk around your car first and back slowly—watch for children and pedestrians.'
    },

    // =========================================================
    // 9. WINTER & ADVERSE CONDITIONS (22 questions)
    // =========================================================
    {
      id: 'winter_01',
      topic: 'winter',
      difficulty: 1,
      q: 'Which road surfaces tend to freeze FIRST when temperatures drop near 0°C?',
      options: [
        'Flat residential streets',
        'Bridges, overpasses, and shaded areas',
        'Downtown intersections',
        'Gravel parking lots'
      ],
      answer: 1,
      explanation: 'Bridges and overpasses freeze before regular road surfaces because cold air circulates both above and below the road deck.',
      simple: 'Bridges and overpasses freeze first because cold air hits top and bottom.',
      terms: ['black_ice']
    },
    {
      id: 'winter_02',
      topic: 'winter',
      difficulty: 1,
      q: 'What is "black ice"?',
      options: [
        'Ice mixed with black gravel',
        'A thin, nearly invisible layer of clear ice on dark pavement',
        'Packed snow in tire ruts',
        'Ice only found in tunnels'
      ],
      answer: 1,
      explanation: 'Black ice is a transparent glaze of ice that blends in with dark asphalt, making the road look merely wet while offering almost zero traction.',
      simple: 'Black ice is nearly invisible clear ice on dark pavement.',
      terms: ['black_ice']
    },
    {
      id: 'winter_03',
      topic: 'winter',
      difficulty: 2,
      q: 'If your vehicle starts to skid on ice (the rear slides out), what should you do?',
      options: [
        'Slam on the brakes and steer opposite to the skid',
        'Ease off the accelerator, avoid slamming the brakes, look where you want to go, and steer smoothly in the direction of the skid',
        'Accelerate hard to pull out of it',
        'Let go of the steering wheel'
      ],
      answer: 1,
      explanation: 'Look where you want the vehicle to travel, take your foot off the gas, and steer smoothly into the direction the rear is sliding—being careful not to overcorrect.',
      simple: 'Skid recovery: ease off gas, look where you want to go, steer smoothly into the skid.',
      terms: ['skid_steering']
    },
    {
      id: 'winter_04',
      topic: 'winter',
      difficulty: 2,
      q: 'How should you brake in an emergency on ice or wet pavement if your vehicle is equipped with Anti-lock Braking System (ABS)?',
      options: [
        'Pump the brake pedal rapidly',
        'Apply firm, continuous pressure to the brake pedal and steer around hazards if needed',
        'Pull the parking brake',
        'Tap the brake lightly'
      ],
      answer: 1,
      explanation: 'With ABS, press and hold the brake pedal firmly without pumping. The pulsing you feel in the pedal is normal—it means ABS is preventing wheel lockup so you can still steer.',
      simple: 'ABS = firm, steady brake pressure (do NOT pump); keep steering.',
      trapFeedback: {
        0: 'Pumping the brakes defeats ABS—let the ABS computer do the pulsing while you hold steady pressure.'
      },
      terms: ['abs']
    },
    {
      id: 'winter_05',
      topic: 'winter',
      difficulty: 2,
      q: 'When should you NEVER use cruise control?',
      options: [
        'On dry, clear, divided highways',
        'On wet, icy, snowy, or slippery roads',
        'During daytime',
        'When driving alone'
      ],
      answer: 1,
      explanation: 'Never use cruise control on wet, icy, or snowy roads. If your tires lose traction, cruise control can keep applying power or cause sudden wheelspin and a skid.',
      simple: 'Turn cruise control OFF in rain, snow, or ice.'
    },
    {
      id: 'winter_06',
      topic: 'winter',
      difficulty: 2,
      q: 'What is "hydroplaning"?',
      options: [
        'Driving through deep snow',
        'When tires lose contact with the road and ride on a thin film of water',
        'Washing your car in winter',
        'Engine overheating in summer'
      ],
      answer: 1,
      explanation: 'At higher speeds in heavy rain or standing water, water builds up faster than tire treads can clear it, lifting the tires off the road.',
      simple: 'Hydroplaning = tires floating on water instead of gripping the road.',
      terms: ['hydroplaning']
    },
    {
      id: 'winter_07',
      topic: 'winter',
      difficulty: 2,
      q: 'If your car begins to hydroplane in heavy rain, what should you do?',
      options: [
        'Slam on the brakes',
        'Ease your foot off the accelerator, keep the wheel straight, and let the car slow until tires regain grip',
        'Steer sharply toward the shoulder',
        'Speed up to cut through the water'
      ],
      answer: 1,
      explanation: 'Do not brake hard or turn sharply while hydroplaning. Simply ease off the gas and steer straight until your tires bite the pavement again.',
      simple: 'Hydroplaning: ease off the gas, steer straight, do not slam brakes.',
      terms: ['hydroplaning']
    },
    {
      id: 'winter_08',
      topic: 'winter',
      difficulty: 1,
      q: 'Before driving after a snowfall, how much snow and ice must you clear from your vehicle?',
      options: [
        'Just a small peephole on the driver\'s windshield',
        'All windows, mirrors, headlights, tail lights, turn signals, and the roof/hood',
        'Only the front windshield',
        'Only the side mirrors'
      ],
      answer: 1,
      explanation: 'Clear all glass, mirrors, lights, and snow piled on the roof/hood (which can slide onto your windshield when braking or blind drivers behind you).',
      simple: 'Clear ALL windows, mirrors, lights, and roof snow before driving.'
    },
    {
      id: 'winter_09',
      topic: 'winter',
      difficulty: 2,
      q: 'In thick fog or blowing snow, which headlight setting gives you the best visibility?',
      options: [
        'High-beam headlights',
        'Low-beam headlights (and fog lights if equipped)',
        'Parking lights only',
        'No lights at all'
      ],
      answer: 1,
      explanation: 'High beams reflect off fog droplets and snowflakes right back into your eyes, creating a blinding white wall. Use low beams so the light aims down at the road.',
      simple: 'Use LOW beams in fog or heavy snow—high beams bounce glare back.'
    },
    {
      id: 'winter_10',
      topic: 'winter',
      difficulty: 2,
      q: 'Why is the road often most slippery during the FIRST 10–15 minutes of a light rain after a dry spell?',
      options: [
        'Rainwater warms up the asphalt',
        'Water mixes with oil, grease, and dust on the road surface before heavy rain washes it away',
        'Tires shrink in rain',
        'Gravity decreases slightly'
      ],
      answer: 1,
      explanation: 'Light rain floats accumulated oil and road film to the surface, creating a slick layer until heavier rain washes it off.',
      simple: 'First rain mixes with oil and dust on the road, making it extra slick.'
    },
    {
      id: 'winter_11',
      topic: 'winter',
      difficulty: 2,
      q: 'What should your following distance be on icy or snow-packed winter roads?',
      options: [
        '1 second',
        '2 seconds',
        'At least 4 to 6 seconds (or more)',
        'Same as summer'
      ],
      answer: 2,
      explanation: 'Stopping distances on snow and ice can be 4 to 10 times longer than on dry pavement. Increase following distance to at least 4–6 seconds.',
      simple: 'Leave 4–6+ seconds following distance on snow and ice.',
      terms: ['following_distance']
    },
    {
      id: 'winter_12',
      topic: 'winter',
      difficulty: 2,
      q: 'If your vehicle does NOT have ABS and the wheels lock up while braking on ice, what should you do?',
      options: [
        'Keep pressing harder on the locked pedal',
        'Ease off the brake slightly just enough to let the wheels roll and regain steering, then reapply ("threshold braking")',
        'Shift into Park',
        'Turn off the engine'
      ],
      answer: 1,
      explanation: 'Locked tires cannot steer. On a non-ABS vehicle, ease off just until the wheels turn again (threshold/cadence braking) so you keep steering control.',
      simple: 'Without ABS, ease off if wheels lock so you can steer, then brake smoothly.'
    },
    {
      id: 'winter_13',
      topic: 'winter',
      difficulty: 2,
      q: 'What should you keep in your vehicle as part of an Alberta winter emergency kit?',
      options: [
        'Only sunglasses',
        'Warm blanket/clothing, flashlight, booster cables, shovel, sand/traction mat, scraper, and non-perishable food/water',
        'Extra summer tires',
        'Only a phone charger'
      ],
      answer: 1,
      explanation: 'Extreme Alberta cold can turn a minor breakdown into an emergency. Carry warm clothes, a blanket, shovel, booster cables, traction aid, flashlight, and snacks.',
      simple: 'Pack warm clothes, blanket, shovel, booster cables, flashlight, and snacks.'
    },
    {
      id: 'winter_14',
      topic: 'winter',
      difficulty: 2,
      q: 'If you become stranded in a winter blizzard on a rural road, what is the safest rule?',
      options: [
        'Leave your car and walk toward the nearest light',
        'Stay inside your vehicle, run the engine briefly for heat while keeping the exhaust pipe clear of snow, and crack a window slightly',
        'Keep the engine running nonstop with snow packed around the muffler',
        'Turn off all hazard lights'
      ],
      answer: 1,
      explanation: 'Stay with your vehicle—it is your best shelter. Keep the tailpipe clear of snow to prevent deadly carbon monoxide buildup, and crack a downwind window slightly while running the heater periodically.',
      simple: 'Stay in your car, keep the exhaust pipe clear of snow, and crack a window.'
    },
    {
      id: 'winter_15',
      topic: 'winter',
      difficulty: 2,
      q: 'Why do intersections often have polished, extra-slippery ice in winter?',
      options: [
        'Streetlights melt the road',
        'Spinning tires when accelerating and braking vehicles polish the packed snow into glare ice',
        'Crosswalks are painted with slippery paint',
        'Cars stop too fast'
      ],
      answer: 1,
      explanation: 'Repeated braking and accelerating at intersections polishes snow into smooth ice. Start braking earlier than usual when approaching winter intersections.',
      simple: 'Brake early for winter intersections—spinning/braking polishes them into glare ice.'
    },
    {
      id: 'winter_16',
      topic: 'winter',
      difficulty: 3,
      q: 'How does All-Wheel Drive (AWD) or Four-Wheel Drive (4WD) affect braking on ice?',
      options: [
        'It cuts stopping distance in half',
        'It helps you accelerate/go on snow, but it does NOT help you stop or turn any faster on ice than a 2WD car',
        'It prevents black ice skids completely',
        'It eliminates the need for winter tires'
      ],
      answer: 1,
      explanation: 'Every vehicle already has four-wheel brakes. AWD/4WD helps you get moving in snow, but winter tires and reduced speed are what help you stop and turn on ice.',
      simple: 'AWD helps you GO, not STOP—all cars brake with all four wheels.',
      mnemonic: 'AWD = All-Wheel Go, NOT All-Wheel Stop!'
    },
    {
      id: 'winter_17',
      topic: 'winter',
      difficulty: 2,
      q: 'Why are winter tires (marked with the mountain/snowflake symbol) much safer than all-season tires below 7°C?',
      options: [
        'They are heavier',
        'Their softer rubber compound stays flexible in freezing temperatures for better grip and shorter stops',
        'They make the heater warmer',
        'They only help in deep mud'
      ],
      answer: 1,
      explanation: 'All-season rubber hardens below 7°C, losing grip even on dry cold pavement. Winter tires stay pliable and have deeper sipes to bite into snow and ice.',
      simple: 'Winter tire rubber stays soft below 7°C for much better grip and braking.'
    },
    {
      id: 'winter_18',
      topic: 'winter',
      difficulty: 2,
      q: 'What should you do when driving through a deep puddle or flooded section of road?',
      options: [
        'Drive through at high speed to splash water out',
        'Avoid deep water if possible; if shallow and safe, drive slowly in a low gear and test your brakes gently afterward to dry them',
        'Shift into neutral and coast',
        'Follow closely behind a truck'
      ],
      answer: 1,
      explanation: 'Never drive through fast-moving or deep floodwater. After passing through shallow puddles, lightly tap your brakes while moving slowly to dry the brake pads/rotors.',
      simple: 'Drive slowly through shallow water and gently test/dry your brakes afterward.'
    },
    {
      id: 'winter_19',
      topic: 'winter',
      difficulty: 2,
      q: 'How should you climb a slippery snow-covered hill?',
      options: [
        'Stop halfway up to test traction',
        'Build gentle, steady momentum before the hill and maintain a smooth, even speed without spinning the tires',
        'Floor the accelerator at the bottom',
        'Use cruise control'
      ],
      answer: 1,
      explanation: 'Stopping on an icy hill makes restarting very hard, while flooring the gas spins the tires and loses grip. Keep steady momentum from the bottom.',
      simple: 'Use steady momentum up a slippery hill without spinning the tires.'
    },
    {
      id: 'winter_20',
      topic: 'winter',
      difficulty: 3,
      q: 'When going DOWN a steep, icy hill, what is the safest way to control your speed?',
      options: [
        'Shift to Neutral and ride the brakes',
        'Shift to a lower gear before starting down and brake gently if needed',
        'Use cruise control',
        'Accelerate slightly'
      ],
      answer: 1,
      explanation: 'Shifting into a lower gear uses engine braking to help hold your speed down without overheating or locking the brakes on ice.',
      simple: 'Use a lower gear going down steep icy hills to avoid locking brakes.',
      mnemonic: 'Low gear down a slippery hill saves your brakes and grip.'
    },
    {
      id: 'winter_21',
      topic: 'winter',
      difficulty: 2,
      q: 'What should you do if strong crosswinds hit your vehicle on an open Alberta highway?',
      options: [
        'Hold the steering wheel lightly with one hand',
        'Reduce speed, keep both hands firmly on the wheel, and be ready when emerging from windbreaks or passing large trucks',
        'Speed up to cut through the wind',
        'Drive on the shoulder'
      ],
      answer: 1,
      explanation: 'Gusts can suddenly push your vehicle sideways, especially when passing semis or leaving tree lines/overpasses. Slow down and keep a firm two-hand grip.',
      simple: 'Slow down and grip the wheel with both hands in strong crosswinds.'
    },
    {
      id: 'winter_22',
      topic: 'winter',
      difficulty: 3,
      q: 'You see a highway maintenance truck spreading salt or sand ahead. Why should you stay well back?',
      options: [
        'Salt/sand can chip your windshield and paint, and the road ahead of the truck has not been treated yet',
        'It is illegal to pass any maintenance truck',
        'They drive at 120 km/h',
        'They stop every 10 metres'
      ],
      answer: 0,
      explanation: 'Stay well behind sand/salt trucks to avoid flying gravel/salt hitting your windshield and because the untreated road ahead of the spreader is likely slicker.',
      simple: 'Stay back from sand/salt trucks—road ahead isn\'t treated yet and flying grit chips glass.',
      mnemonic: 'Behind the salt truck = treated; ahead of it = untreated ice!'
    }
  ];
})();
