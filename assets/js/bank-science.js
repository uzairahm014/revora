/* Revora Science bank — Years 7–11 (KS3 and GCSE combined science). */
(function () {
  "use strict";
  const RB = window.RevoraBank;

  RB.registerSubject({
    id: "science",
    name: "Science",
    tagline: "Biology, chemistry and physics — explained.",
    icon: "science",
    theme: "sky",
    blurb: "Understand how the living and physical world work.",
    topics: [
      /* ───────────────────────── YEAR 7 ───────────────────────── */
      {
        id: "cells-body",
        year: 7,
        name: "Cells & body systems",
        unit: "Biology",
        blurb: "Explore the building blocks of life and how organs keep us alive.",
        facts: [
          ["Cell membrane", "Thin partially permeable layer that controls what enters and leaves the cell"],
          ["Cytoplasm", "Jelly-like fluid where most chemical reactions in the cell take place"],
          ["Nucleus", "Control centre of the cell that contains genetic material (DNA)"],
          ["Mitochondria", "Organelles where aerobic respiration releases energy for the cell"],
          ["Ribosomes", "Tiny structures where proteins are made"],
          ["Cell wall", "Rigid layer made of cellulose that supports and protects plant cells"],
          ["Chloroplast", "Plant cell structure that absorbs light energy for photosynthesis"],
          ["Permanent vacuole", "Large fluid-filled space containing cell sap in plant cells"],
          ["Unicellular organism", "Living thing made of only one cell, such as an amoeba or a bacterium"],
          ["Multicellular organism", "Living thing made of many specialised cells working together"],
          ["Red blood cell", "Specialised cell that carries oxygen and has no nucleus"],
          ["Nerve cell", "Specialised cell with long fibres that carries electrical impulses around the body"],
          ["Organ system", "Group of organs working together to carry out a major function, such as digestion"]
        ],
        extras: [
          ["Which structure is found in plant cells but NOT in animal cells?", "Cell wall", ["Cell membrane", "Cytoplasm", "Nucleus"], "Plant cells have a cellulose cell wall, chloroplasts and a permanent vacuole. Animal cells do not.", "foundation"],
          ["A root hair cell has a long, thin extension. Why is this useful?", "It gives a large surface area to absorb water and mineral ions quickly.", ["It allows the cell to make food by photosynthesis.", "It helps the cell carry oxygen around the plant.", "It stores the plant's genetic material."], "A long root hair cell increases the surface area in contact with soil, so water and mineral ions can be absorbed faster.", "core"],
          ["Which statement about bacteria is correct?", "They are single-celled organisms with no nucleus.", ["They are multicellular animals with a backbone.", "Their cells contain chloroplasts for photosynthesis.", "They have a nucleus but no cell membrane."], "Bacteria are prokaryotes. Their genetic material is not enclosed in a nucleus, and they have no chloroplasts or mitochondria.", "core"],
          ["Which sequence shows the levels of organisation from smallest to largest?", "Cell → tissue → organ → organ system → organism", ["Tissue → cell → organ → organism → organ system", "Cell → organ → tissue → organ system → organism", "Organ → cell → tissue → organism → organ system"], "Specialised cells form tissues, tissues form organs, organs form organ systems and organ systems work together in an organism.", "foundation"],
          ["Why do muscle cells contain many mitochondria?", "They need a lot of energy from aerobic respiration to contract.", ["They need chloroplasts to absorb light energy.", "They store most of their DNA in mitochondria.", "They need to make cellulose for the cell wall."], "Muscle contraction needs a large, steady supply of energy. Mitochondria release this energy by aerobic respiration.", "core"],
          ["A sperm cell has a tail. What is its main function?", "To swim towards the egg cell.", ["To absorb light for photosynthesis.", "To carry oxygen around the body.", "To produce digestive enzymes in the stomach."], "The tail lets the sperm cell swim so that it can reach and fertilise the egg cell.", "foundation"],
          ["Which part of a cell controls the movement of substances into and out of the cell?", "Cell membrane", ["Nucleus", "Cytoplasm", "Ribosome"], "The cell membrane is partially permeable, so it lets some substances through and keeps others out.", "foundation"],
          ["Which specialised cell has many chloroplasts and is found near the top of a leaf?", "Palisade mesophyll cell", ["Red blood cell", "Sperm cell", "Nerve cell"], "Palisade mesophyll cells sit near the upper surface of a leaf and are packed with chloroplasts to absorb light for photosynthesis.", "core"]
        ]
      },
      {
        id: "particles-mixtures",
        year: 7,
        name: "Particles & separating mixtures",
        unit: "Chemistry",
        blurb: "Use particle theory to explain states of matter and how mixtures are separated.",
        facts: [
          ["Particle theory", "Model that explains matter as tiny particles in constant random motion"],
          ["Solid arrangement", "Particles packed closely in a regular pattern, vibrating about fixed positions"],
          ["Liquid arrangement", "Particles close together but in an irregular arrangement, able to slide past each other"],
          ["Gas arrangement", "Particles far apart, moving quickly and randomly in all directions"],
          ["Melting", "Change of state from solid to liquid when particles gain energy"],
          ["Freezing", "Change of state from liquid to solid when particles lose energy"],
          ["Evaporation", "Change from liquid to gas at the surface, at temperatures below boiling point"],
          ["Boiling", "Change from liquid to gas throughout the liquid at its boiling point"],
          ["Condensation", "Change from gas to liquid when particles cool and lose energy"],
          ["Sublimation", "Change directly from solid to gas without first becoming a liquid"],
          ["Diffusion", "Spreading of particles from a region of high concentration to low concentration"],
          ["Solute", "Substance that dissolves in a solvent to form a solution"],
          ["Solvent", "Substance in which a solute dissolves, such as water in salt solution"],
          ["Distillation", "Separation method that boils a liquid and condenses the vapour to collect a pure liquid"]
        ],
        extras: [
          ["Which method is best for separating an insoluble solid from a liquid?", "Filtration", ["Simple distillation", "Paper chromatography", "Sublimation"], "Filtration uses filter paper to trap the insoluble solid as residue while the liquid passes through as filtrate.", "foundation"],
          ["In paper chromatography, why is the starting line drawn in pencil?", "Pencil is insoluble, so it will not dissolve and move up the paper with the solvent.", ["Pencil marks the level of the solvent.", "Pencil reacts with the paper to separate the dyes.", "Pencil makes the paper waterproof."], "A pencil line does not dissolve in the solvent, so it stays at the start and does not mix with the samples.", "core"],
          ["Which change of state happens when steam touches a cold mirror?", "Condensation", ["Evaporation", "Sublimation", "Melting"], "Steam (a gas) loses energy to the cold mirror and condenses into liquid water droplets.", "foundation"],
          ["Why does a gas spread out to fill the whole room?", "Its particles move quickly and are far apart, so they spread to fill the available space.", ["Its particles are held in fixed positions.", "Its particles are closely packed and only slide over each other.", "Its particles are pulled together by strong forces."], "Gas particles have lots of energy and move randomly in all directions, so they quickly spread through a room.", "foundation"],
          ["Which mixture can be separated by simple distillation to collect pure water?", "Salt dissolved in water", ["Sand mixed with water", "Coloured inks", "Two insoluble powders"], "Heating evaporates the water, leaving the salt behind. The water vapour is then condensed and collected as pure liquid water.", "core"],
          ["When a liquid is heated, what happens to its particles?", "They gain energy and move faster.", ["They get larger.", "They turn into different atoms.", "They stop moving."], "Heating transfers energy to the particles, so they move faster and further apart. The particles themselves do not change size.", "foundation"],
          ["Why does diffusion happen faster at a higher temperature?", "Particles have more kinetic energy and move faster.", ["Particles become lighter and float.", "Particles get bigger and push each other.", "Particles stop colliding with each other."], "At higher temperatures, particles have more kinetic energy, so they move and spread out more quickly.", "stretch"]
        ]
      },
      {
        id: "forces-speed",
        year: 7,
        name: "Forces & speed",
        unit: "Physics",
        blurb: "Describe motion with speed calculations, graphs and balanced-force diagrams.",
        facts: [
          ["Force", "A push or a pull that can change an object's motion or shape"],
          ["Newton (N)", "Unit used to measure force"],
          ["Resultant force", "Single force that has the same effect as all the forces acting on an object combined"],
          ["Balanced forces", "Forces on an object that are equal in size and opposite in direction"],
          ["Unbalanced forces", "Forces that do not cancel out and cause a change in motion"],
          ["Speed equation", "speed = distance ÷ time"],
          ["Average speed", "Total distance travelled divided by total time taken"],
          ["Stationary on a distance–time graph", "Horizontal section of the line, showing that the object is not moving"],
          ["Constant speed on a distance–time graph", "Straight sloped section of the line, showing equal distances in equal times"],
          ["Gravity", "Non-contact force that attracts masses towards each other, and pulls objects towards Earth's centre"],
          ["Weight equation", "weight = mass × gravitational field strength"],
          ["Friction", "Contact force that opposes motion between two surfaces"],
          ["Air resistance", "Drag force that opposes motion through air"],
          ["Upthrust", "Upward force exerted by a fluid on an object placed in it"]
        ],
        extras: [
          ["A cyclist travels 120 m in 15 s. What is her average speed?", "8 m/s", ["4 m/s", "15 m/s", "105 m/s"], "Average speed = distance ÷ time = 120 m ÷ 15 s = 8 m/s.", "foundation"],
          ["On a distance–time graph, what does a curve that gets steeper show?", "The object is speeding up.", ["The object is stationary.", "The object moves at constant speed.", "The object is moving backwards."], "The gradient of a distance–time graph is speed. A steeper curve means the gradient, and therefore the speed, is increasing.", "core"],
          ["Which force slows a parachute as it falls?", "Air resistance", ["Gravity", "Upthrust only", "Magnetic force"], "Air resistance is a drag force that acts opposite to the motion of the parachute through the air.", "foundation"],
          ["A book rests on a table. Which pair of forces is balanced?", "Weight downwards and the normal contact force upwards", ["Weight only", "Friction and magnetism", "Upthrust and gravity both acting downwards"], "Because the book is stationary, the upward contact force from the table balances the downward force of gravity.", "core"],
          ["A bag has a mass of 5 kg. Use g = 9.8 N/kg. What is its weight on Earth?", "49 N", ["5 N", "0.51 N", "14.8 N"], "Weight = mass × gravitational field strength = 5 kg × 9.8 N/kg = 49 N.", "foundation"],
          ["Which statement about mass and weight is correct?", "Mass is the amount of matter in an object; weight is the force of gravity on it.", ["Mass is measured in newtons; weight is measured in kilograms.", "Mass changes with location, but weight does not.", "Weight and mass are the same quantity."], "Mass is measured in kilograms and stays the same anywhere. Weight is a force measured in newtons and depends on gravitational field strength.", "core"],
          ["Two teams pull a rope. Team A pulls with 300 N to the left and Team B pulls with 250 N to the right. What is the resultant force?", "50 N to the left", ["50 N to the right", "550 N to the left", "0 N"], "The forces act in opposite directions, so subtract: 300 N − 250 N = 50 N to the left.", "stretch"],
          ["A car travels 150 m in 10 s and then 150 m in 20 s. What is its average speed for the whole journey?", "10 m/s", ["7.5 m/s", "15 m/s", "12 m/s"], "Total distance = 300 m. Total time = 30 s. Average speed = 300 ÷ 30 = 10 m/s.", "stretch"]
        ],
        gen: "sci-speed"
      },
      {
        id: "reproduction-variation",
        year: 7,
        name: "Reproduction & variation",
        unit: "Biology",
        blurb: "Compare sexual and asexual reproduction, flower structure and inherited variation.",
        facts: [
          ["Gamete", "Sex cell such as a sperm, egg or pollen grain"],
          ["Fertilisation", "Joining of a male and a female gamete so that their nuclei fuse"],
          ["Zygote", "Single cell formed when two gametes fuse"],
          ["Sexual reproduction", "Reproduction involving two parents and the fusion of gametes, producing offspring with variation"],
          ["Asexual reproduction", "Reproduction involving one parent, producing offspring that are genetically identical to it"],
          ["Pollination", "Transfer of pollen from an anther to a stigma"],
          ["Anther", "Part of a flower that produces pollen grains"],
          ["Stigma", "Part of a flower that receives pollen grains during pollination"],
          ["Ovary (plant)", "Part of a flower that contains ovules, which become seeds after fertilisation"],
          ["Embryo", "Early stage of development of a new organism after fertilisation"],
          ["Placenta", "Organ that exchanges oxygen, nutrients and waste between a fetus and its mother's blood"],
          ["Amniotic fluid", "Liquid that cushions and protects a developing fetus"],
          ["Variation", "Differences in characteristics between individuals of the same species"],
          ["Inherited variation", "Differences caused by genes passed from parents to offspring"],
          ["Environmental variation", "Differences caused by surroundings, lifestyle or upbringing"]
        ],
        extras: [
          ["Which part of a flower becomes the fruit after fertilisation?", "Ovary", ["Anther", "Stigma", "Petal"], "The ovules inside the ovary become seeds, and the ovary develops into the fruit.", "foundation"],
          ["Why is sexual reproduction important for variation?", "Gametes from two parents fuse, mixing genetic material from both.", ["It makes offspring that are exact clones of one parent.", "It involves only one parent.", "It stops mutations from happening."], "Each gamete carries a different mix of alleles. When they fuse, the offspring has a new combination of genes.", "core"],
          ["A strawberry plant sends out runners that grow into new plants. What type of reproduction is this?", "Asexual reproduction", ["Sexual reproduction", "Pollination", "Fertilisation"], "Only one parent is involved and no gametes fuse, so the new plants are genetically identical clones.", "foundation"],
          ["Which of these is an example of environmental variation?", "A plant growing taller because it receives more light.", ["Natural eye colour", "Blood group", "Number of chromosomes in a body cell"], "Light, food and other surroundings affect how an organism develops. Eye colour and blood group are inherited.", "core"],
          ["Which sequence correctly shows human development?", "Gametes → fertilisation → zygote → embryo → fetus", ["Zygote → gametes → embryo → fetus → fertilisation", "Embryo → gametes → zygote → fetus → fertilisation", "Gametes → zygote → fertilisation → fetus → embryo"], "Sperm and egg fuse at fertilisation to form a zygote, which divides to form an embryo and then a fetus.", "core"],
          ["What is the main function of the placenta?", "To exchange oxygen, nutrients and waste between the mother and the fetus.", ["To store the baby's genetic material.", "To produce milk for the baby.", "To cushion the fetus in fluid."], "The placenta brings the fetal blood close to the mother's blood so substances can be exchanged without the two blood supplies mixing.", "foundation"],
          ["Which statement about asexual reproduction is true?", "The offspring are genetically identical to the parent.", ["It always needs two parents.", "It produces more genetic variation than sexual reproduction.", "It cannot happen in plants."], "Asexual reproduction uses only one parent and no gamete fusion, so the offspring are clones. Many plants reproduce asexually.", "foundation"]
        ]
      },
      {
        id: "energy-circuits",
        year: 7,
        name: "Energy & simple circuits",
        unit: "Physics",
        blurb: "Trace energy transfers, explain heating and build series and parallel circuits.",
        facts: [
          ["Kinetic energy store", "Energy an object has because it is moving"],
          ["Gravitational potential energy store", "Energy stored in an object because of its height above the ground"],
          ["Chemical energy store", "Energy stored in fuels, food and batteries"],
          ["Conservation of energy", "Energy cannot be created or destroyed, only transferred between stores"],
          ["Conduction", "Transfer of thermal energy through a solid by vibrating particles"],
          ["Convection", "Transfer of thermal energy in fluids by moving currents of particles"],
          ["Thermal radiation", "Transfer of energy by infrared waves, which needs no particles"],
          ["Electrical current", "Flow of electric charge around a circuit, measured in amperes"],
          ["Series circuit", "Circuit with only one path, so the same current flows through every component"],
          ["Parallel circuit", "Circuit with branches, so current splits between the branches"],
          ["Potential difference", "Energy transferred per unit of charge, measured in volts"],
          ["Resistance", "Opposition to the flow of current, measured in ohms"],
          ["Cell", "Single source of electrical energy, shown by one short line and one long line in a circuit diagram"],
          ["Open switch", "Component that creates a gap in a circuit so current cannot flow"]
        ],
        extras: [
          ["Why are metals good thermal conductors?", "Their particles are close together and pass vibrations along quickly.", ["They contain moving currents of gas.", "They trap infrared radiation inside them.", "They have no particles to slow the energy down."], "In a solid metal, tightly packed particles vibrate and pass energy to their neighbours quickly. Metals also have delocalised electrons that help transfer energy.", "core"],
          ["In a series circuit, one bulb breaks and the other bulb goes out. Why?", "There is only one path, so the broken bulb creates a gap and stops the current.", ["The current takes another path around the broken bulb.", "The bulbs share the voltage equally.", "The cell stops producing charge."], "A series circuit has a single loop. If any part of that loop breaks, current cannot flow anywhere in the circuit.", "foundation"],
          ["Which energy transfer takes place in a battery-powered torch?", "Chemical store → electrical → light and thermal stores", ["Light → chemical → thermal stores", "Kinetic → chemical → sound only", "Thermal → electrical → chemical stores"], "The battery's chemical store transfers energy electrically to the bulb, which gives useful light and some wasted thermal energy.", "core"],
          ["Why does a radiator heat a whole room mainly by convection?", "Warm air near the radiator rises and cooler air sinks, forming a circulating current.", ["Hot particles travel through the walls.", "The radiator emits only sound waves.", "Air particles are created by the heat."], "Air near the radiator warms, becomes less dense and rises. Cooler, denser air sinks, setting up a convection current around the room.", "core"],
          ["Two identical bulbs are connected in parallel to one cell. How does their brightness compare with the same bulbs in series?", "Each bulb is brighter in parallel because each branch gets the full potential difference of the cell.", ["Both bulbs are dimmer in parallel because the current splits.", "Neither bulb lights because a parallel circuit is broken.", "The bulbs only light when one bulb is removed."], "In parallel, each branch is connected directly across the cell, so each bulb receives the full cell voltage. In series, the voltage is shared between the bulbs.", "stretch"],
          ["What happens to the current at a junction in a parallel circuit?", "The current from the cell splits between the branches.", ["The current is used up in the first branch.", "The current is the same in every branch.", "The current flows backwards along the wires."], "Charge is conserved, so the total current leaving the cell equals the sum of the currents in the separate branches.", "core"]
        ],
        gen: "sci-energy-cost"
      },
      /* ───────────────────────── YEAR 8 ───────────────────────── */
      {
        id: "digestion-nutrition",
        year: 8,
        name: "Digestion & nutrition",
        unit: "Biology",
        blurb: "Follow food through the body and link nutrients to a healthy diet.",
        facts: [
          ["Carbohydrase", "Enzyme that breaks down carbohydrates such as starch into simple sugars"],
          ["Protease", "Enzyme that breaks down proteins into amino acids"],
          ["Lipase", "Enzyme that breaks down lipids into fatty acids and glycerol"],
          ["Amylase", "Carbohydrase made in the salivary glands and pancreas that digests starch"],
          ["Oesophagus", "Tube that carries food from the mouth to the stomach using muscular contractions"],
          ["Stomach", "Organ that churns food and releases protease and hydrochloric acid"],
          ["Hydrochloric acid (stomach)", "Acid that gives the stomach a low pH, helping enzymes work and killing microbes"],
          ["Bile", "Alkaline liquid made by the liver that neutralises stomach acid and emulsifies fats"],
          ["Gall bladder", "Organ that stores bile before releasing it into the small intestine"],
          ["Small intestine", "Organ where most digested food is absorbed into the blood"],
          ["Villi", "Finger-like projections of the small intestine that increase surface area for absorption"],
          ["Large intestine", "Organ that absorbs water from undigested food, forming faeces"],
          ["Digestion", "Breakdown of large insoluble food molecules into small soluble ones that can be absorbed"],
          ["Balanced diet", "Diet containing the right amounts of carbohydrates, proteins, lipids, vitamins, minerals, fibre and water"],
          ["Deficiency disease", "Disease caused by not getting enough of a particular nutrient"]
        ],
        extras: [
          ["Why does the stomach contain hydrochloric acid?", "To kill harmful microorganisms and provide the best pH for protease.", ["To emulsify fats into small droplets.", "To absorb water from food into the blood.", "To break down starch into glucose."], "Stomach acid kills many swallowed microbes and gives protease its optimum acidic pH.", "foundation"],
          ["What is the role of bile in fat digestion?", "It emulsifies fats into small droplets, increasing their surface area for lipase.", ["It chemically digests fats into fatty acids on its own.", "It makes the small intestine more acidic.", "It absorbs fatty acids directly into the blood."], "Bile is alkaline and emulsifies fats. Smaller fat droplets give lipase a much larger surface area to work on.", "core"],
          ["A person lacks vitamin C. Which deficiency disease may they develop?", "Scurvy", ["Rickets", "Anaemia", "Kwashiorkor"], "Vitamin C is needed to make healthy connective tissue. A lack of it causes scurvy, with bleeding gums and poor wound healing.", "core"],
          ["Which nutrient is needed mainly for growth and repair of body tissues?", "Protein", ["Carbohydrate", "Fat", "Fibre"], "Proteins are made of amino acids, which are used to build new cells and repair damaged tissues.", "foundation"],
          ["Where is most water absorbed from undigested food?", "Large intestine", ["Stomach", "Small intestine", "Oesophagus"], "The large intestine absorbs water and mineral ions from the remaining undigested food, leaving faeces.", "foundation"],
          ["Which enzyme digests starch?", "Amylase", ["Protease", "Lipase", "Bile"], "Amylase is a carbohydrase. It breaks starch down into smaller sugars such as maltose.", "foundation"],
          ["Why do villi have thin walls and a rich blood supply?", "To speed up absorption of digested food into the blood.", ["To make digestive enzymes for the stomach.", "To store bile until it is needed.", "To grind food into smaller pieces."], "Thin walls give a short diffusion path, and a rich blood supply carries absorbed food away to keep the concentration gradient steep.", "core"],
          ["Which food test shows that starch is present?", "Iodine solution turns blue-black.", ["Benedict's solution turns brick-red.", "Biuret reagent turns purple.", "A glowing splint relights."], "Iodine solution is orange-brown and turns blue-black when starch is present. Benedict's tests for reducing sugars and Biuret tests for protein.", "stretch"]
        ]
      },
      {
        id: "atoms-periodic-table",
        year: 8,
        name: "Atoms & the periodic table",
        unit: "Chemistry",
        blurb: "Discover subatomic particles, elements, compounds and patterns in the periodic table.",
        facts: [
          ["Atom", "Smallest particle of an element that still has the properties of that element"],
          ["Element", "Pure substance made of only one type of atom"],
          ["Compound", "Substance made of atoms of two or more elements chemically bonded together"],
          ["Proton", "Subatomic particle with a relative charge of +1 and a relative mass of 1"],
          ["Neutron", "Subatomic particle with no charge and a relative mass of 1"],
          ["Electron", "Subatomic particle with a relative charge of −1 and a relative mass of about 1/2000"],
          ["Atomic number", "Number of protons in an atom, which decides its position in the periodic table"],
          ["Mass number", "Total number of protons and neutrons in an atom's nucleus"],
          ["Isotopes", "Atoms of the same element with different numbers of neutrons"],
          ["Group (periodic table)", "Vertical column of elements with the same number of electrons in their outer shell"],
          ["Period (periodic table)", "Horizontal row of elements showing the number of occupied electron shells"],
          ["Group 1", "Alkali metals that are soft, reactive and have one electron in their outer shell"],
          ["Group 7", "Halogens that are non-metals with seven outer-shell electrons and form −1 ions"],
          ["Group 0", "Noble gases with full outer electron shells, making them very unreactive"]
        ],
        extras: [
          ["A sodium atom has 11 protons and 12 neutrons. What is its mass number?", "23", ["11", "12", "1"], "Mass number = protons + neutrons = 11 + 12 = 23.", "foundation"],
          ["An atom has 17 protons and 18 neutrons. How many electrons does the neutral atom have?", "17", ["18", "35", "1"], "A neutral atom has the same number of electrons as protons. Here that is 17.", "foundation"],
          ["Why do elements in the same group react in similar ways?", "They have the same number of electrons in their outer shell.", ["They have the same mass number.", "They have identical nuclei.", "They are all metals."], "Chemical reactions depend mainly on the outer-shell electrons, so elements in the same group react similarly.", "core"],
          ["Which statement best describes a compound?", "Atoms of different elements chemically joined together in fixed proportions.", ["A mixture of two elements that can be separated by filtering.", "A substance containing only one type of atom.", "A solution of a metal in water."], "In a compound, elements are chemically bonded, so the compound has different properties from its elements.", "foundation"],
          ["Which particle has almost all the mass of an atom but no electric charge?", "Neutron", ["Proton", "Electron", "Ion"], "Neutrons and protons are found in the nucleus and carry nearly all the atom's mass. Neutrons have no charge.", "foundation"],
          ["Where in an atom are protons and neutrons found?", "In the nucleus", ["In the outer energy levels", "In the electron cloud around the nucleus", "In the space between atoms"], "Protons and neutrons are packed together in the tiny, dense nucleus at the centre of the atom.", "foundation"],
          ["Why are Group 0 gases unreactive?", "They have full outer electron shells.", ["They have one outer electron.", "They have no electrons at all.", "They are all radioactive."], "Group 0 atoms already have a stable, full outer shell, so they do not need to gain, lose or share electrons.", "core"],
          ["Which is a typical property of most metals?", "They are good conductors of electricity.", ["They are poor conductors of heat.", "They are brittle and dull.", "They form negative ions by gaining electrons."], "Metals conduct electricity and heat, are malleable and shiny, and lose electrons to form positive ions.", "foundation"]
        ],
        gen: "sci-atom-counts"
      },
      {
        id: "light-sound",
        year: 8,
        name: "Light & sound",
        unit: "Physics",
        blurb: "Investigate reflection, refraction, lenses, waves and how we hear sound.",
        facts: [
          ["Reflection", "Bouncing of light off a surface"],
          ["Law of reflection", "Angle of incidence equals the angle of reflection"],
          ["Refraction", "Bending of light as it passes from one transparent material to another where its speed changes"],
          ["Transparent", "Material that lets most light pass through clearly so objects can be seen through it"],
          ["Translucent", "Material that lets some light pass through but scatters it so objects are not seen clearly"],
          ["Opaque", "Material that does not let light pass through and absorbs or reflects it"],
          ["Convex lens", "Lens that is thicker in the middle and converges parallel rays of light to a focus"],
          ["Concave lens", "Lens that is thinner in the middle and diverges parallel rays of light"],
          ["Frequency", "Number of complete waves produced per second, measured in hertz (Hz)"],
          ["Amplitude", "Maximum displacement of a wave from its rest position; relates to loudness for sound"],
          ["Echo", "Reflected sound wave that reaches the listener after the original sound"],
          ["Pitch", "How high or low a sound is, determined by the frequency of the sound wave"],
          ["Vacuum", "Space with no particles, through which sound cannot travel but light can"],
          ["Auditory range", "Range of frequencies a healthy young human ear can hear, about 20 Hz to 20,000 Hz"]
        ],
        extras: [
          ["Why can light travel through space but sound cannot?", "Light is an electromagnetic wave and needs no particles, but sound needs particles to vibrate.", ["Space contains air that blocks sound.", "Sound is too fast to travel through space.", "Light uses air particles that are present in space."], "Sound is a mechanical wave that passes energy by making particles vibrate. Space is a vacuum, so there are no particles for sound to travel through.", "core"],
          ["A ray of light hits a mirror at 30° to the normal. What is the angle of reflection?", "30°", ["60°", "90°", "15°"], "The law of reflection states that the angle of incidence equals the angle of reflection, so the reflected ray is also at 30° to the normal.", "foundation"],
          ["Which type of lens is used to correct short-sightedness?", "Concave lens", ["Convex lens", "Plane mirror", "Glass prism"], "A short-sighted eye focuses light in front of the retina. A concave (diverging) lens spreads the rays slightly so they focus on the retina.", "stretch"],
          ["A sound wave has a higher frequency. How does it sound?", "Higher pitch", ["Louder only", "Lower pitch", "Quieter only"], "Pitch depends on frequency. A higher frequency means more vibrations per second and a higher-pitched sound.", "foundation"],
          ["Why does a straw in a glass of water look bent at the surface?", "Light refracts as it passes between water and air.", ["Light reflects back into the water.", "Water absorbs all the light from the straw.", "The straw really bends in the water."], "Light changes speed and bends (refracts) when it travels from water into air, so the straw appears in a different position.", "core"],
          ["Which material is translucent?", "Frosted glass", ["Clear window glass", "A wooden door", "A thin metal sheet"], "Translucent materials such as frosted glass let some light through but scatter it, so objects behind them cannot be seen clearly.", "foundation"],
          ["A sound wave travels at 340 m/s and an echo returns after 0.8 s. How far away is the reflecting wall?", "136 m", ["272 m", "68 m", "425 m"], "Total distance travelled = speed × time = 340 × 0.8 = 272 m. The sound travels there and back, so the wall is 272 ÷ 2 = 136 m away.", "stretch"]
        ],
        gen: "sci-echo"
      },
      {
        id: "photosynthesis-respiration",
        year: 8,
        name: "Photosynthesis & respiration",
        unit: "Biology",
        blurb: "Compare how plants make glucose and how all living cells release energy.",
        facts: [
          ["Photosynthesis", "Process plants use to make glucose from carbon dioxide and water using light energy"],
          ["Photosynthesis word equation", "carbon dioxide + water → glucose + oxygen (using light energy and chlorophyll)"],
          ["Chlorophyll", "Green pigment in chloroplasts that absorbs light energy for photosynthesis"],
          ["Limiting factor", "Something such as light intensity, carbon dioxide or temperature that limits the rate of photosynthesis when in short supply"],
          ["Respiration", "Chemical reaction in cells that releases energy from glucose"],
          ["Aerobic respiration", "Breakdown of glucose using oxygen to release energy, producing carbon dioxide and water"],
          ["Aerobic respiration word equation", "glucose + oxygen → carbon dioxide + water (+ energy)"],
          ["Anaerobic respiration in animals", "Breakdown of glucose without oxygen, producing lactic acid and a small amount of energy"],
          ["Anaerobic respiration in yeast", "Breakdown of glucose without oxygen, producing ethanol and carbon dioxide"],
          ["Fermentation", "Anaerobic respiration in yeast that produces ethanol and carbon dioxide, used in brewing and baking"],
          ["Oxygen debt", "Extra oxygen needed after anaerobic exercise to break down lactic acid"],
          ["Stomata", "Tiny pores on a leaf that let carbon dioxide enter and oxygen and water vapour leave"],
          ["Palisade mesophyll", "Layer near the top of a leaf packed with chloroplasts for photosynthesis"]
        ],
        extras: [
          ["Which gas is produced by photosynthesis and used in respiration?", "Oxygen", ["Carbon dioxide", "Nitrogen", "Hydrogen"], "Photosynthesis releases oxygen as a product. Aerobic respiration uses oxygen to release energy from glucose.", "foundation"],
          ["Which gas is produced by aerobic respiration and used in photosynthesis?", "Carbon dioxide", ["Oxygen", "Nitrogen", "Methane"], "Aerobic respiration produces carbon dioxide, and plants use carbon dioxide as a reactant in photosynthesis.", "foundation"],
          ["A plant is kept in dim light. What happens to the rate of photosynthesis?", "It decreases because light is the limiting factor.", ["It increases because less light is wasted.", "It stays the same because temperature is unchanged.", "It stops completely at once."], "Light provides the energy for photosynthesis. In dim light, light intensity limits the rate, so fewer reactions happen per second.", "core"],
          ["Why do plants respire at night?", "They need to release energy from glucose all the time, but cannot photosynthesise without light.", ["To make glucose from oxygen in the dark.", "To produce chlorophyll for the next day.", "To absorb water through their leaves."], "Respiration happens in living cells day and night to release energy for life processes. Photosynthesis stops at night because there is no light.", "core"],
          ["What is oxygen debt?", "The extra oxygen needed after anaerobic respiration to break down lactic acid.", ["The oxygen used up during photosynthesis.", "The oxygen stored inside a leaf.", "The oxygen produced by fermentation in yeast."], "During hard exercise, anaerobic respiration builds up lactic acid. The extra oxygen taken in afterwards is used to break the lactic acid down.", "stretch"],
          ["Which word equation shows anaerobic respiration in human muscle?", "glucose → lactic acid (+ energy)", ["glucose + oxygen → carbon dioxide + water (+ energy)", "glucose → ethanol + carbon dioxide (+ energy)", "carbon dioxide + water → glucose + oxygen"], "In muscle cells without enough oxygen, glucose is partly broken down into lactic acid, releasing a small amount of energy.", "core"],
          ["Why are most plant leaves broad and thin?", "They have a large surface area to absorb light and short diffusion paths for gases.", ["They reduce water loss to zero.", "They keep the leaf away from sunlight.", "They store starch in the stem."], "A broad, thin leaf gives a large surface area for capturing light and lets carbon dioxide diffuse in quickly.", "foundation"],
          ["Why do bubbles form when yeast respires anaerobically in warm sugar solution?", "Carbon dioxide is produced.", ["Oxygen is produced.", "Water is boiled into steam.", "Nitrogen is released from the sugar."], "Anaerobic respiration in yeast produces ethanol and carbon dioxide gas. The carbon dioxide forms the bubbles.", "foundation"]
        ]
      },
      {
        id: "acids-alkalis-reactions",
        year: 8,
        name: "Acids, alkalis & reactions",
        unit: "Chemistry",
        blurb: "Measure pH, describe neutralisation and recognise exothermic and endothermic changes.",
        facts: [
          ["Acid", "Substance with a pH below 7 that produces hydrogen ions (H⁺) in water"],
          ["Alkali", "Soluble base with a pH above 7 that produces hydroxide ions (OH⁻) in water"],
          ["Neutral solution", "Solution with pH 7, such as pure water"],
          ["pH scale", "Scale from 0 to 14 that measures how acidic or alkaline a solution is"],
          ["Indicator", "Substance that changes colour depending on whether a solution is acidic or alkaline"],
          ["Litmus", "Indicator that turns red in acid and blue in alkali"],
          ["Universal indicator", "Indicator that shows a range of colours to estimate pH"],
          ["Neutralisation", "Reaction between an acid and a base that forms a salt and water"],
          ["Metal plus acid reaction", "Acid + metal → salt + hydrogen"],
          ["Acid plus metal carbonate", "Acid + metal carbonate → salt + water + carbon dioxide"],
          ["Salt (chemistry)", "Compound formed when the hydrogen of an acid is replaced by a metal or ammonium ion"],
          ["Base", "Substance that neutralises an acid; soluble bases are called alkalis"],
          ["Exothermic reaction", "Reaction that transfers heat energy to the surroundings, raising the temperature"],
          ["Endothermic reaction", "Reaction that takes in heat energy from the surroundings, lowering the temperature"]
        ],
        extras: [
          ["What gas is produced when magnesium reacts with hydrochloric acid?", "Hydrogen", ["Oxygen", "Carbon dioxide", "Chlorine"], "Metal + acid → salt + hydrogen. Hydrogen gives a squeaky pop with a lighted splint.", "foundation"],
          ["What gas is produced when calcium carbonate reacts with hydrochloric acid?", "Carbon dioxide", ["Hydrogen", "Oxygen", "Chlorine"], "Acid + metal carbonate → salt + water + carbon dioxide. Carbon dioxide turns limewater milky.", "foundation"],
          ["Which reaction is exothermic?", "Burning wood releases heat into the surroundings.", ["Photosynthesis absorbs light energy.", "Heating calcium carbonate to decompose it.", "Melting ice by leaving it in a warm room."], "Exothermic reactions transfer heat energy to the surroundings. Burning wood is a combustion reaction that releases heat and light.", "core"],
          ["Sodium hydroxide solution is added to hydrochloric acid until the pH is 7. What is formed?", "Sodium chloride and water", ["Sodium chloride and hydrogen", "Chlorine and water", "Sodium and oxygen"], "This is a neutralisation reaction: acid + base → salt + water. Hydrochloric acid forms chloride salts, so the salt is sodium chloride.", "core"],
          ["A solution has a pH of 2. Which statement is correct?", "It is acidic and turns blue litmus red.", ["It is alkaline and turns red litmus blue.", "It is neutral and has a pH of 7.", "It is a weak alkali."], "pH values below 7 are acidic. Acids turn blue litmus paper red.", "foundation"],
          ["Which general equation represents a neutralisation reaction?", "acid + base → salt + water", ["acid + base → salt + hydrogen", "acid + metal → salt + water", "acid + carbonate → salt + hydrogen"], "When an acid reacts with a base, the hydrogen ions and hydroxide ions combine to form water, leaving a salt.", "foundation"],
          ["Which ion is responsible for acidity in aqueous solutions?", "Hydrogen ion, H⁺", ["Hydroxide ion, OH⁻", "Sodium ion, Na⁺", "Chloride ion, Cl⁻"], "Acids produce hydrogen ions when they dissolve in water. Alkalis produce hydroxide ions.", "core"],
          ["Which change would make a reaction mixture colder?", "An endothermic reaction taking in energy from the surroundings.", ["An exothermic reaction releasing energy.", "Adding a catalyst to the reaction.", "Increasing the concentration of the reactants."], "Endothermic reactions absorb heat energy from their surroundings, so the temperature of the mixture falls.", "core"],
          ["Which substance is an alkali?", "Sodium hydroxide solution", ["Hydrochloric acid", "Pure water", "Copper oxide powder"], "An alkali is a soluble base. Sodium hydroxide dissolves in water and produces hydroxide ions, giving a pH above 7. Copper oxide is an insoluble base.", "stretch"]
        ]
      },
      /* ───────────────────────── YEAR 9 ───────────────────────── */
      {
        id: "cell-transport",
        year: 9,
        name: "Cell biology & transport",
        unit: "Biology",
        blurb: "Compare diffusion, osmosis and active transport across cells and exchange surfaces.",
        facts: [
          ["Diffusion", "Net movement of particles from high to low concentration down a concentration gradient"],
          ["Osmosis", "Net movement of water molecules through a partially permeable membrane from a dilute to a concentrated solution"],
          ["Active transport", "Movement of particles against a concentration gradient using energy from respiration"],
          ["Partially permeable membrane", "Membrane that lets some small molecules such as water through but not larger solute molecules"],
          ["Concentration gradient", "Difference in concentration between two areas"],
          ["Surface area to volume ratio", "Ratio of an object's outer surface area to its volume; smaller objects have a larger ratio"],
          ["Prokaryotic cell", "Cell without a nucleus, such as a bacterium, with a loop of DNA and no membrane-bound organelles"],
          ["Eukaryotic cell", "Cell with a nucleus and membrane-bound organelles, found in animals, plants and fungi"],
          ["Mitosis", "Cell division that produces two genetically identical diploid cells for growth and repair"],
          ["Differentiation", "Process by which a cell becomes specialised for a particular job"],
          ["Stem cell", "Undifferentiated cell that can divide and develop into specialised cell types"],
          ["Magnification equation", "magnification = image size ÷ actual size"],
          ["Resolution", "Ability to distinguish two close points as separate; improved by using a shorter wavelength"],
          ["Root hair cell", "Cell with a long thin extension that increases surface area for absorbing water and mineral ions"]
        ],
        extras: [
          ["Root hair cells absorb mineral ions from soil where the ion concentration is higher inside the cell. Which process is used?", "Active transport", ["Osmosis only", "Diffusion only", "Transpiration"], "Minerals move against their concentration gradient, from low concentration in the soil to high concentration in the cell. This needs energy from respiration.", "core"],
          ["A plant cell is placed in pure water. What happens?", "Water enters by osmosis and the cell becomes turgid.", ["Water leaves by osmosis and the cell becomes flaccid.", "Salt enters by diffusion and the cell shrinks.", "The cell bursts immediately because it has no cell wall."], "Pure water is more dilute than the cell contents, so water moves in by osmosis. The cell wall stops the plant cell from bursting.", "foundation"],
          ["Which is a feature of a prokaryotic cell?", "Its DNA is a loop that is not enclosed in a nucleus.", ["It has chloroplasts and a large vacuole.", "It has many mitochondria.", "Its DNA is inside a nucleus."], "Prokaryotes, such as bacteria, have a loop of chromosomal DNA and small rings called plasmids. They have no nucleus or membrane-bound organelles.", "core"],
          ["Why do organisms need exchange surfaces such as villi or gills?", "To give a large surface area and a short diffusion path for faster exchange.", ["To reduce the number of blood vessels.", "To stop diffusion from happening.", "To store waste products inside the body."], "Exchange surfaces increase surface area and have thin walls, so oxygen, nutrients and waste can diffuse quickly enough for the organism's needs.", "foundation"],
          ["What happens to a red blood cell placed in a concentrated salt solution?", "Water leaves by osmosis and the cell shrinks.", ["Water enters by osmosis and the cell bursts.", "Salt enters and the cell swells.", "Nothing happens because the membrane is fully permeable."], "The salt solution is more concentrated than the cell contents, so water moves out through the partially permeable membrane and the cell shrinks.", "core"],
          ["Which statement about mitosis is correct?", "It produces two genetically identical diploid cells.", ["It produces four genetically different gametes.", "It halves the chromosome number.", "It produces two cells with half the DNA."], "Mitosis separates identical copies of the chromosomes into two daughter cells, each with the same chromosome number as the parent cell.", "core"],
          ["Why is a root hair cell long and thin?", "It increases the surface area to volume ratio for absorbing water and ions.", ["It reduces the need for a cell membrane.", "It allows photosynthesis in the dark.", "It helps the plant move towards water."], "A long, thin extension gives a large surface area compared with the cell's volume, so more water and ions can enter.", "foundation"]
        ],
        gen: "sci-magnification"
      },
      {
        id: "bonding-structure",
        year: 9,
        name: "Atoms, bonding & structure",
        unit: "Chemistry",
        blurb: "Link ionic, covalent and metallic bonding to the properties of materials.",
        facts: [
          ["Ionic bond", "Strong electrostatic attraction between oppositely charged ions"],
          ["Covalent bond", "Shared pair of electrons between two non-metal atoms"],
          ["Metallic bond", "Electrostatic attraction between metal cations and a sea of delocalised electrons"],
          ["Giant ionic lattice", "Regular arrangement of alternating positive and negative ions held by strong ionic bonds"],
          ["Giant covalent structure", "Many atoms joined by covalent bonds in a continuous network, such as diamond or silicon dioxide"],
          ["Simple molecular structure", "Small groups of atoms held by strong covalent bonds, with weak forces between separate molecules"],
          ["Diamond", "Giant covalent structure of carbon where each atom is bonded to four others; very hard and does not conduct electricity"],
          ["Graphite", "Giant covalent structure of carbon in layers; each atom bonds to three others, leaving delocalised electrons between layers"],
          ["Graphene", "Single layer of graphite one atom thick; strong, flexible and a good conductor"],
          ["Fullerenes", "Molecules of carbon arranged in hollow shapes such as cages and tubes"],
          ["Alloy", "Mixture of a metal with other elements; different-sized atoms stop the layers sliding easily"],
          ["Delocalised electrons", "Outer electrons that are free to move through a metal or graphite and carry charge"],
          ["Electrostatic attraction", "Force of attraction between oppositely charged particles"],
          ["Intermolecular forces", "Weak forces between separate molecules, not chemical bonds"]
        ],
        extras: [
          ["Why does graphite conduct electricity?", "It has delocalised electrons between its layers that are free to move.", ["It has ions that are free to move.", "Its layers slide over each other easily.", "It contains strong intermolecular forces."], "Each carbon atom in graphite forms three covalent bonds, leaving one delocalised electron per atom. These electrons can move along the layers and carry charge.", "core"],
          ["Why is diamond very hard?", "Each carbon atom is joined to four others by strong covalent bonds in a giant lattice.", ["It has weak forces between small molecules.", "It contains mobile ions that hold the lattice together.", "Its layers slide over each other easily."], "Diamond's giant covalent network has strong bonds in every direction, so the structure is very hard to break apart.", "foundation"],
          ["Why do ionic compounds have high melting points?", "Strong electrostatic attraction between ions in the giant lattice needs a lot of energy to overcome.", ["Weak intermolecular forces between molecules must be broken.", "Delocalised electrons repel each other strongly.", "Covalent bonds are always weaker than ionic bonds."], "Ionic compounds form giant lattices. Melting requires breaking many strong attractions between oppositely charged ions, so the melting point is high.", "core"],
          ["Why do simple molecular substances have low boiling points?", "Weak intermolecular forces between molecules are easy to overcome.", ["The covalent bonds inside each molecule are very weak.", "They contain no bonds at all.", "Their molecules are very heavy and slow."], "Boiling a simple molecular substance only separates its molecules. The weak forces between molecules break easily, even though the covalent bonds inside each molecule are strong.", "core"],
          ["Why is an alloy harder than a pure metal?", "Different-sized atoms disrupt the layers so they cannot slide over each other easily.", ["Alloys contain no metallic bonds.", "Alloy atoms are joined by ionic bonds.", "Delocalised electrons are removed from alloys."], "Pure metals have layers of identical atoms that slide easily. Different-sized atoms in an alloy distort the layers and make the material harder.", "foundation"],
          ["Molten sodium chloride conducts electricity, but solid sodium chloride does not. Why?", "In the solid, ions are fixed in place; when molten, the ions are free to move.", ["In the solid, electrons are free to move.", "In the molten state, the ions become covalent molecules.", "Solid sodium chloride contains no charged particles."], "Conduction requires charged particles that can move. Solid sodium chloride has ions locked in a lattice; melting frees them to move and carry current.", "stretch"],
          ["Which structure is a single layer of graphite, one atom thick?", "Graphene", ["Diamond", "A fullerene cage", "A sodium chloride lattice"], "Graphene is a single sheet of carbon atoms arranged in hexagons. It is strong, flexible and conducts electricity.", "foundation"]
        ]
      },
      {
        id: "energy-efficiency",
        year: 9,
        name: "Energy & efficiency",
        unit: "Physics",
        blurb: "Calculate useful energy, wasted energy, efficiency and the cost of electricity.",
        facts: [
          ["Efficiency", "Useful energy transferred as a fraction or percentage of the total energy supplied"],
          ["Efficiency equation", "efficiency = useful output energy ÷ total input energy"],
          ["Efficiency as a percentage", "efficiency percentage = (useful output energy ÷ total input energy) × 100%"],
          ["Wasted energy", "Energy transferred to unwanted stores, often thermal energy transferred to the surroundings"],
          ["Dissipation", "Spreading out of energy into the surroundings, usually as heat, making it less useful"],
          ["Law of conservation of energy", "Total energy before a transfer equals total energy after; energy is not created or destroyed"],
          ["Kilowatt (kW)", "Unit of power equal to 1000 watts"],
          ["Kilowatt-hour (kWh)", "Unit of energy equal to 1 kW of power used for 1 hour"],
          ["Power equation", "power = energy transferred ÷ time taken"],
          ["Useful energy output", "Energy transferred to the intended store, such as light from a lamp"],
          ["Insulation", "Material that reduces unwanted energy transfer, often by trapping air"],
          ["Thermal conductivity", "Measure of how well a material conducts thermal energy"],
          ["Lubrication", "Using oil or grease to reduce friction between moving parts and wasted thermal energy"],
          ["Payback time", "Time taken for the savings from an energy-saving measure to equal its cost"]
        ],
        extras: [
          ["A motor is supplied with 500 J of energy and transfers 350 J usefully. What is its efficiency?", "70%", ["30%", "143%", "35%"], "Efficiency = useful output ÷ total input × 100% = 350 ÷ 500 × 100% = 70%. The other 150 J (30%) is wasted.", "foundation"],
          ["Which unit is used to measure power?", "Watt", ["Joule", "Newton", "Kelvin"], "Power is the rate of energy transfer, measured in watts. One watt is one joule per second.", "foundation"],
          ["Why are cavity walls filled with insulation?", "Trapped air reduces conduction and convection, lowering heat loss.", ["Insulation increases thermal conductivity.", "Insulation generates extra heat inside the cavity.", "Insulation blocks only infrared radiation from the Sun."], "Insulating foam contains many tiny air pockets. Air is a poor conductor, and the pockets stop large convection currents, so less thermal energy escapes.", "core"],
          ["A device is 25% efficient. How much useful energy does it transfer from 800 J of input energy?", "200 J", ["600 J", "800 J", "25 J"], "Useful energy = efficiency × total input = 0.25 × 800 J = 200 J. The remaining 600 J is wasted.", "core"],
          ["A 2 kW kettle runs for 0.5 hours. How much energy does it use?", "1 kWh", ["4 kWh", "0.25 kWh", "2.5 kWh"], "Energy transferred = power × time = 2 kW × 0.5 h = 1 kWh.", "foundation"],
          ["Which statement best describes energy dissipation?", "Energy spreads into the surroundings, often as low-temperature heat, and becomes harder to use.", ["Energy is destroyed when it is wasted.", "Wasted energy disappears completely.", "Useful energy is converted into mass."], "Energy is conserved, not destroyed. When energy is dissipated, it spreads out into many stores, usually warming the surroundings slightly, so it is difficult to use again.", "core"],
          ["Why is oil used on a bicycle chain?", "It lubricates moving parts, reducing friction and wasted thermal energy.", ["It increases the mass of the bicycle to improve grip.", "It increases friction so the chain grips the gears.", "It makes the chain a better electrical conductor."], "Lubricants reduce friction between moving surfaces. Less friction means less energy is wasted as heat and the parts wear out more slowly.", "foundation"]
        ],
        gen: "sci-efficiency"
      },
      {
        id: "waves-electromagnetism",
        year: 9,
        name: "Waves & the EM spectrum",
        unit: "Physics",
        blurb: "Describe transverse and longitudinal waves and the electromagnetic spectrum.",
        facts: [
          ["Wave", "Oscillation that transfers energy without transferring matter"],
          ["Transverse wave", "Wave in which oscillations are perpendicular to the direction of energy transfer, such as light"],
          ["Longitudinal wave", "Wave in which oscillations are parallel to the direction of energy transfer, such as sound"],
          ["Wavelength", "Distance between two consecutive identical points on a wave, such as two crests"],
          ["Frequency", "Number of waves passing a point per second, measured in hertz"],
          ["Amplitude (wave)", "Maximum displacement from the rest position; the height of a wave from rest to crest"],
          ["Wave speed equation", "wave speed = frequency × wavelength"],
          ["Electromagnetic spectrum", "Continuous range of transverse waves with electric and magnetic fields, ordered by frequency"],
          ["Electromagnetic spectrum order", "radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays (increasing frequency)"],
          ["Visible light spectrum order", "red, orange, yellow, green, blue, indigo, violet (increasing frequency)"],
          ["Infrared radiation", "Electromagnetic waves felt as heat, used in thermal imaging and TV remote controls"],
          ["Ultraviolet radiation", "Electromagnetic waves with higher frequency than visible light that can damage skin cells and cause sunburn"],
          ["Gamma rays", "Highest-frequency electromagnetic waves with shortest wavelengths, used in sterilising equipment and radiotherapy"],
          ["Ionising radiation", "Radiation with enough energy to remove electrons from atoms, such as ultraviolet, X-rays and gamma rays"]
        ],
        extras: [
          ["Which type of wave is sound?", "Longitudinal wave", ["Transverse wave", "Electromagnetic wave", "Radio wave"], "In a sound wave, particles vibrate parallel to the direction the wave travels, making it longitudinal. Sound also needs a medium.", "foundation"],
          ["Which electromagnetic waves have the longest wavelength?", "Radio waves", ["Gamma rays", "X-rays", "Ultraviolet"], "Radio waves have the lowest frequency and longest wavelength in the electromagnetic spectrum.", "foundation"],
          ["A wave has a frequency of 50 Hz and a wavelength of 2 m. What is its speed?", "100 m/s", ["25 m/s", "52 m/s", "0.04 m/s"], "Wave speed = frequency × wavelength = 50 Hz × 2 m = 100 m/s.", "foundation"],
          ["Which list is in order of increasing frequency?", "infrared, visible light, ultraviolet, X-rays", ["X-rays, ultraviolet, visible light, infrared", "visible light, infrared, ultraviolet, X-rays", "ultraviolet, visible light, infrared, X-rays"], "Frequency increases from radio waves towards gamma rays. Infrared is just below visible light, and ultraviolet and X-rays are above it.", "core"],
          ["Why is ultraviolet radiation dangerous to humans?", "It is ionising and can damage DNA in skin cells.", ["It is non-ionising and only warms the skin.", "It has the lowest frequency of all electromagnetic waves.", "It cannot reach the Earth's surface at all."], "Ultraviolet has enough energy to ionise atoms and damage DNA, which can lead to skin cancer. Sunscreen and clothing help block it.", "core"],
          ["Which wave property determines how bright visible light appears?", "Amplitude", ["Wavelength", "Frequency", "Wave speed"], "Brightness depends on the amplitude (intensity) of the light wave. Colour depends on frequency and wavelength.", "core"],
          ["Which statement about all electromagnetic waves in a vacuum is correct?", "They travel at the same speed, about 3.0 × 10⁸ m/s.", ["They all have the same wavelength.", "They need air particles to travel.", "They are all longitudinal waves."], "All electromagnetic waves are transverse and travel at the speed of light in a vacuum. Their frequencies and wavelengths differ.", "stretch"]
        ],
        gen: "sci-wave-equation"
      },
      {
        id: "genetics-variation",
        year: 9,
        name: "Genetics & variation",
        unit: "Biology",
        blurb: "Use alleles, Punnett squares and meiosis to explain inheritance and genetic disorders.",
        facts: [
          ["DNA", "Polymer made of two strands coiled into a double helix that stores genetic information"],
          ["Gene", "Short section of DNA that codes for a particular protein or characteristic"],
          ["Chromosome", "Coiled-up molecule of DNA found in the nucleus; humans have 23 pairs in body cells"],
          ["Allele", "Different version of the same gene"],
          ["Dominant allele", "Allele that is expressed even when only one copy is present"],
          ["Recessive allele", "Allele that is only expressed when two copies are present"],
          ["Genotype", "The alleles an organism has for a characteristic, such as Bb"],
          ["Phenotype", "The observable characteristics of an organism, such as brown eyes"],
          ["Homozygous", "Having two identical alleles for a gene, such as BB or bb"],
          ["Heterozygous", "Having two different alleles for a gene, such as Bb"],
          ["Meiosis", "Cell division that produces four genetically different haploid gametes"],
          ["Mutation", "Random change in the DNA base sequence that can create a new allele"],
          ["Punnett square", "Grid used to predict the possible genotypes of offspring from two parents"],
          ["Cystic fibrosis", "Human genetic disorder caused by a recessive allele that affects the lungs and digestive system"]
        ],
        extras: [
          ["Two heterozygous parents (Bb × Bb) have children. What is the probability that a child shows the recessive phenotype?", "25%", ["50%", "75%", "0%"], "The Punnett square gives BB, Bb, Bb and bb. Only bb (1 out of 4) shows the recessive phenotype, so the probability is 25%.", "core"],
          ["In humans, brown eyes (B) are dominant to blue eyes (b). A blue-eyed parent has genotype bb. Which alleles can this parent pass on?", "b only", ["Only the dominant allele B", "Both B and b equally", "BB"], "A homozygous recessive parent has two copies of the recessive allele, so every gamete carries b.", "foundation"],
          ["What is produced at the end of meiosis?", "Four genetically different haploid cells", ["Two genetically identical diploid cells", "Two identical haploid cells", "Four diploid body cells"], "Meiosis halves the chromosome number and produces four gametes. Crossing over and independent assortment make the gametes genetically different.", "core"],
          ["A normal human body cell contains 46 chromosomes. How many chromosomes are in a normal human sperm cell?", "23", ["46", "92", "12"], "Gametes are haploid, so they contain half the chromosome number of body cells: 46 ÷ 2 = 23.", "foundation"],
          ["Which of these is a homozygous genotype?", "BB", ["Dd", "Rr", "Yy"], "Homozygous means having two identical alleles for a gene. BB is homozygous; Dd, Rr and Yy are heterozygous.", "foundation"],
          ["A mutation occurs in a skin cell. Why is it unlikely to be passed on to offspring?", "Skin cells do not form gametes.", ["Mutations never affect DNA.", "Skin cells have no genes.", "Only recessive alleles can be inherited."], "Only mutations in cells that produce gametes can be inherited. A mutation in a body cell affects only that organism.", "stretch"],
          ["Which molecule stores genetic information in a double helix?", "DNA", ["Glucose", "Protein", "Starch"], "DNA is a polymer of two strands wound into a double helix. Its base sequence stores the instructions for making proteins.", "foundation"],
          ["Which genetic disorder is caused by a recessive allele?", "Cystic fibrosis", ["Huntington's disease", "Down syndrome", "Type 2 diabetes"], "Cystic fibrosis develops when a person inherits two recessive alleles. Huntington's disease is caused by a dominant allele, and Down syndrome is caused by an extra chromosome.", "core"],
          ["A gene codes for a particular what?", "Protein", ["Lipid only", "Carbohydrate", "Water"], "A gene is a section of DNA that codes for the amino acid sequence of a protein. Proteins determine many characteristics and control cell reactions.", "foundation"]
        ]
      },
      /* ───────────────────────── YEAR 10 ───────────────────────── */
      {
        id: "gcse-cell-biology",
        year: 10,
        name: "Cell biology & organisation",
        unit: "Biology",
        blurb: "Master cell structures, the cell cycle, transport and specialised exchange surfaces.",
        facts: [
          ["Eukaryotic cell features", "Nucleus, cytoplasm, cell membrane, mitochondria and ribosomes; plant cells also have a cell wall, chloroplasts and a vacuole"],
          ["Prokaryotic cell features", "No nucleus; a loop of chromosomal DNA, plasmids, ribosomes, a cell membrane and a cell wall"],
          ["Plasmid", "Small circular ring of DNA in a bacterium that can be transferred between cells"],
          ["Mitosis", "Stage of the cell cycle in which one cell divides into two genetically identical diploid cells"],
          ["Cell cycle stages", "Interphase (growth and DNA replication), mitosis (nuclear division) and cytokinesis (cytoplasm divides)"],
          ["Diffusion (GCSE)", "Passive net movement of particles from high to low concentration, down a concentration gradient"],
          ["Osmosis (GCSE)", "Diffusion of water through a partially permeable membrane from high to low water potential"],
          ["Active transport (GCSE)", "Movement of substances against a concentration gradient using energy from ATP produced by respiration"],
          ["Exchange surface adaptations", "Large surface area, thin membrane, good blood supply and ventilation to maximise diffusion"],
          ["Villi adaptations", "Millions increase surface area; thin walls, capillaries and lacteals absorb digested food quickly"],
          ["Alveoli adaptations", "Many tiny air sacs with thin walls and a rich blood supply for rapid gas exchange"],
          ["Root hair cell (GCSE)", "Long extension that increases surface area for absorbing water by osmosis and mineral ions by active transport"],
          ["Cell differentiation (GCSE)", "Process where an unspecialised cell develops features to become specialised for a particular job"],
          ["Surface area to volume ratio (GCSE)", "Ratio of outer surface area to volume; smaller cells have a larger ratio and exchange substances faster"]
        ],
        extras: [
          ["Why are mitochondria numerous in muscle cells?", "They supply ATP by aerobic respiration for muscle contraction.", ["They store genetic information for the cell.", "They carry out photosynthesis.", "They make cellulose for cell walls."], "Muscle contraction needs a lot of ATP. Mitochondria are the site of aerobic respiration, which releases that energy.", "foundation"],
          ["Which feature is found in both eukaryotic and prokaryotic cells?", "Ribosomes", ["Nucleus", "Chloroplasts", "Mitochondria"], "Both cell types make proteins using ribosomes. Prokaryotes have no nucleus, chloroplasts or mitochondria.", "foundation"],
          ["A potato cylinder is placed in concentrated sugar solution. What happens?", "Water moves out by osmosis and the potato loses mass.", ["Water moves in and the potato gains mass.", "Sugar moves in by osmosis and the potato gains mass.", "The potato gains mass by active transport."], "The sugar solution has a lower water potential than the potato cells, so water leaves through the partially permeable membranes by osmosis.", "core"],
          ["Why is active transport important in plant roots?", "It moves mineral ions into root hair cells against their concentration gradient.", ["It moves water into roots without using energy.", "It allows water to leave roots by osmosis.", "It moves oxygen out of roots down a gradient."], "Mineral ions are often more concentrated inside root cells than in the soil. Active transport uses energy from respiration to move them in.", "core"],
          ["Which sequence correctly describes the cell cycle?", "Interphase → mitosis → cytokinesis", ["Mitosis → interphase → cytokinesis", "Cytokinesis → mitosis → interphase", "Interphase → meiosis → cytokinesis"], "During interphase the cell grows and copies its DNA. Mitosis divides the nucleus, and cytokinesis divides the cytoplasm to form two cells.", "foundation"],
          ["A single-celled organism has a very large surface area to volume ratio. Why is this useful?", "Diffusion into and out of the cell is fast enough to supply its needs.", ["It makes the cell need more oxygen than it can get.", "It slows down all diffusion.", "It stops the cell losing any heat."], "A large surface area to volume ratio means there is plenty of membrane for substances to diffuse across compared with the volume that needs supplying.", "stretch"],
          ["Why do alveoli have a rich blood supply?", "To maintain a steep concentration gradient for oxygen and carbon dioxide diffusion.", ["To carry out photosynthesis inside the lungs.", "To produce mucus for the airways.", "To keep the lungs stiff and inflated."], "Blood flow removes oxygen and brings carbon dioxide, keeping steep concentration gradients between the air in the alveoli and the blood.", "core"]
        ],
        gen: "sci-magnification-gcse"
      },
      {
        id: "gcse-atomic-structure",
        year: 10,
        name: "Atomic structure & the periodic table",
        unit: "Chemistry",
        blurb: "Describe atomic structure, isotopes, electron shells and trends in groups.",
        facts: [
          ["Atom (GCSE)", "Smallest part of an element; has a tiny central nucleus surrounded by electrons in energy levels"],
          ["Nucleus (atom)", "Dense central part of an atom made of protons and neutrons, containing nearly all its mass"],
          ["Proton (GCSE)", "Subatomic particle with relative charge +1 and relative mass 1; its number equals the atomic number"],
          ["Neutron (GCSE)", "Subatomic particle with relative charge 0 and relative mass 1; number = mass number − atomic number"],
          ["Electron (GCSE)", "Subatomic particle with relative charge −1 and relative mass 1/1836, occupying energy levels around the nucleus"],
          ["Isotopes (GCSE)", "Atoms of the same element with the same number of protons but different numbers of neutrons"],
          ["Relative atomic mass (Ar)", "Weighted average mass of atoms of an element compared with 1/12 of the mass of a carbon-12 atom"],
          ["Relative isotopic mass", "Mass of an isotope compared with 1/12 of the mass of a carbon-12 atom"],
          ["Group number (main group)", "Number of electrons in the outer shell of an atom"],
          ["Period number", "Number of occupied electron shells in an atom"],
          ["Group 1 trend", "Reactivity increases down the group because the outer electron is farther from the nucleus and lost more easily"],
          ["Group 7 trend", "Reactivity decreases down the group, while melting and boiling points increase down the group"],
          ["Group 0 trend", "Noble gases are unreactive with full outer shells, and their boiling points increase down the group"],
          ["Ions (GCSE)", "Charged particles formed when atoms lose or gain electrons to gain a full outer shell"]
        ],
        extras: [
          ["An atom of chlorine-35 has 17 protons. How many neutrons does it have?", "18", ["17", "35", "52"], "Number of neutrons = mass number − number of protons = 35 − 17 = 18.", "foundation"],
          ["What is the electron configuration of a sodium atom (atomic number 11)?", "2,8,1", ["2,8,2", "2,7,2", "8,2,1"], "Sodium has 11 electrons. Two fill the first shell, eight fill the second and one goes into the third shell: 2,8,1.", "foundation"],
          ["Why is chlorine-37 an isotope of chlorine-35?", "Both have 17 protons but different numbers of neutrons.", ["They have different numbers of protons.", "They have different numbers of electrons in the neutral atoms.", "Chlorine-37 has 20 protons and 17 neutrons."], "Isotopes of an element always have the same number of protons but different numbers of neutrons. Chlorine-35 has 18 neutrons and chlorine-37 has 20.", "core"],
          ["Which statement about the nucleus of an atom is correct?", "It contains most of the atom's mass and is positively charged.", ["It contains most of the atom's volume and is neutral.", "It contains electrons and protons.", "It has a negative charge."], "The nucleus contains protons and neutrons, which hold nearly all the atom's mass. Protons make the nucleus positively charged.", "foundation"],
          ["Why does reactivity increase down Group 1?", "The outer electron is farther from the nucleus and shielded, so it is lost more easily.", ["The atoms have more outer electrons down the group.", "The atoms get smaller down the group.", "The outer shell becomes full down the group."], "Down Group 1, atoms get larger and the outer electron is farther from the nucleus with more shielding. It is lost more easily, so the metal is more reactive.", "stretch"],
          ["Which ion does a chlorine atom form to gain a full outer shell?", "Cl⁻, by gaining one electron", ["Cl⁺, by losing one electron", "Cl²⁻, by gaining two electrons", "Cl²⁺, by losing two electrons"], "Chlorine is in Group 7, so it has seven outer electrons. It gains one electron to complete the outer shell, forming a −1 ion.", "core"],
          ["What is the electron configuration of an oxide ion, O²⁻? (Oxygen has atomic number 8.)", "2,8", ["2,6", "2,8,8", "8,2"], "An oxygen atom has 8 electrons (2,6). The O²⁻ ion has gained 2 electrons, giving 10 electrons arranged 2,8.", "stretch"]
        ],
        gen: "sci-subatomic-gcse"
      },
      {
        id: "gcse-bonding",
        year: 10,
        name: "Bonding, structure & properties",
        unit: "Chemistry",
        blurb: "Explain how ionic, covalent and metallic bonding control the properties of substances.",
        facts: [
          ["Ionic bonding", "Transfer of electrons from metal atoms to non-metal atoms, forming oppositely charged ions held by strong electrostatic attraction"],
          ["Covalent bonding", "Sharing of pairs of electrons between non-metal atoms"],
          ["Metallic bonding", "Lattice of positive metal ions surrounded by delocalised electrons attracted to the ions"],
          ["Dot-and-cross diagram", "Diagram showing outer-shell electrons of bonded atoms, with one element's electrons as dots and the other's as crosses"],
          ["State symbols", "(s) solid, (l) liquid, (g) gas and (aq) dissolved in water"],
          ["Giant ionic lattice properties", "High melting and boiling points; conduct electricity when molten or aqueous, but not when solid"],
          ["Simple molecular properties", "Low melting and boiling points; do not conduct electricity; weak intermolecular forces between molecules"],
          ["Giant covalent properties", "Very high melting points; mostly insoluble; usually do not conduct electricity except graphite and graphene"],
          ["Diamond structure", "Each carbon atom forms four strong covalent bonds in a tetrahedral giant lattice"],
          ["Graphite structure", "Each carbon atom forms three covalent bonds in hexagonal layers, leaving one delocalised electron per atom"],
          ["Graphene and fullerenes", "Graphene is a single layer of graphite; fullerenes are hollow carbon cages or tubes such as nanotubes"],
          ["Polymers", "Large molecules made of many repeating small units called monomers joined by covalent bonds"],
          ["Alloys (GCSE)", "Mixtures of a metal with other elements; different-sized atoms disrupt layers, making the alloy harder"],
          ["Nanoparticles", "Very small particles (1–100 nm) with a high surface area to volume ratio, used in catalysts, sunscreens and medicine"]
        ],
        extras: [
          ["What type of bonding is present in magnesium oxide?", "Ionic", ["Covalent", "Metallic", "Hydrogen"], "Magnesium is a metal and oxygen is a non-metal. Magnesium atoms transfer electrons to oxygen atoms, forming Mg²⁺ and O²⁻ ions held by ionic bonds.", "foundation"],
          ["Which substance has a giant covalent structure?", "Silicon dioxide", ["Carbon dioxide", "Sodium chloride", "Iodine"], "Silicon dioxide is a giant covalent lattice. Carbon dioxide and iodine are simple molecular, and sodium chloride is ionic.", "core"],
          ["Why is ice less dense than liquid water?", "In ice, water molecules form an open lattice held by hydrogen bonds, leaving more space.", ["Ice molecules are lighter than liquid water molecules.", "Ice has no intermolecular forces.", "Liquid water molecules are smaller than ice molecules."], "When water freezes, hydrogen bonds hold molecules in an open hexagonal arrangement with empty spaces. This makes ice less dense, so it floats.", "stretch"],
          ["Why do metals conduct electricity?", "Delocalised electrons are free to move through the lattice.", ["Positive ions move freely through the lattice.", "They contain free protons.", "Covalent bonds break to release electrons."], "In a metal, outer electrons from each atom become delocalised and can move through the structure, carrying charge and current.", "foundation"],
          ["Which pair of elements is most likely to form an ionic compound?", "Potassium and chlorine", ["Carbon and oxygen", "Nitrogen and hydrogen", "Chlorine and oxygen"], "Ionic bonding usually happens between a metal and a non-metal. Potassium is a Group 1 metal and chlorine is a Group 7 non-metal.", "core"],
          ["Why does sodium chloride solution conduct electricity, while solid sodium chloride does not?", "Ions are free to move in solution but fixed in the solid lattice.", ["Electrons are free in solution only.", "Solid sodium chloride contains no ions.", "Water molecules carry all the current by themselves."], "In the solid lattice, Na⁺ and Cl⁻ ions are held in fixed positions. When dissolved, the ions separate and can move to carry charge.", "core"],
          ["A carbon nanotube resembles which structure?", "A rolled-up single layer of graphene", ["A fragment of diamond", "An ionic lattice", "A simple molecule of water"], "Carbon nanotubes are fullerenes: cylinders made from a rolled-up sheet of graphene. They are strong and conduct electricity.", "foundation"],
          ["Why do simple molecular substances not conduct electricity?", "They have no free electrons or mobile ions.", ["They have only weak covalent bonds.", "They contain delocalised electrons.", "They are always ionic compounds."], "Electrical conduction needs mobile charged particles. Simple molecular substances have neutral molecules, so they cannot carry current.", "foundation"],
          ["Which is a property of nanoparticles?", "High surface area to volume ratio", ["Extremely low surface area", "They are larger than most cells", "They cannot be used as catalysts"], "Nanoparticles are 1–100 nm across, so a very large proportion of their atoms are on the surface. This makes them effective catalysts.", "core"]
        ]
      },
      {
        id: "gcse-electricity-energy",
        year: 10,
        name: "Energy, circuits & electrical equations",
        unit: "Physics",
        blurb: "Apply circuit rules and equations for charge, potential difference, resistance and power.",
        facts: [
          ["Electric current (GCSE)", "Rate of flow of electric charge; current = charge ÷ time, measured in amperes"],
          ["Potential difference (GCSE)", "Energy transferred per coulomb of charge; potential difference = energy ÷ charge, measured in volts"],
          ["Charge equation", "charge = current × time (Q = I t)"],
          ["Ohm's law", "potential difference = current × resistance (V = I R)"],
          ["Resistance (GCSE)", "Opposition to current flow; resistance = potential difference ÷ current (R = V ÷ I)"],
          ["Electrical power equations", "P = V I and P = I² R, with power in watts"],
          ["Energy transferred (electrical)", "E = P t or E = Q V, with energy in joules"],
          ["Series circuit rules", "Same current everywhere; total potential difference is shared; total resistance equals the sum of the resistances"],
          ["Parallel circuit rules", "Potential difference is the same across each branch; total current splits; total resistance is less than the smallest branch resistance"],
          ["Alternating current (a.c.)", "Current that repeatedly changes direction, supplied by UK mains at about 230 V and 50 Hz"],
          ["Direct current (d.c.)", "Current that flows in one direction only, supplied by cells and batteries"],
          ["National Grid", "Network of cables and transformers transferring electrical energy across the country"],
          ["Step-up transformer", "Increases potential difference and reduces current to reduce energy loss in transmission cables"],
          ["Step-down transformer", "Decreases potential difference to safer levels for homes and industry"]
        ],
        extras: [
          ["A current of 2 A flows for 30 s. How much charge flows?", "60 C", ["15 C", "0.07 C", "32 C"], "Charge = current × time = 2 A × 30 s = 60 C.", "foundation"],
          ["A 12 V battery is connected across a 4 Ω resistor. What is the current?", "3 A", ["48 A", "0.33 A", "8 A"], "From V = I R, current = potential difference ÷ resistance = 12 V ÷ 4 Ω = 3 A.", "foundation"],
          ["Why is electrical energy transmitted at high voltage in the National Grid?", "High voltage means a lower current, so less energy is wasted as heat in the cables.", ["High voltage makes the current larger and cheaper to transmit.", "High voltage increases the resistance of the cables.", "High voltage changes alternating current into direct current."], "For a given power, increasing the voltage reduces the current. Less current means less heating in the transmission cables, so less energy is wasted.", "stretch"],
          ["A 60 W lamp is switched on for 10 s. How much energy is transferred?", "600 J", ["6 J", "70 J", "0.17 J"], "Energy transferred = power × time = 60 W × 10 s = 600 J.", "foundation"],
          ["Which statement about UK mains electricity is correct?", "It is alternating current at about 230 V and 50 Hz.", ["It is direct current at 230 V and 50 Hz.", "It is alternating current at 12 V and 230 Hz.", "It is direct current at 50 V and 230 Hz."], "UK mains supply is alternating current. It reverses direction 50 times per second (50 Hz) and has a potential difference of about 230 V.", "core"],
          ["What is the function of the earth wire in a three-pin plug?", "To provide a safe path for current if a live wire touches a metal case.", ["To carry current during normal operation.", "To reduce the mains voltage to 12 V.", "To complete the circuit when the switch is open."], "The earth wire is a safety wire. If a fault makes the metal case live, current flows safely to earth and the fuse or circuit breaker cuts the supply.", "core"],
          ["A series circuit has a 6 V battery and two identical bulbs. What is the potential difference across each bulb?", "3 V", ["6 V", "12 V", "0 V"], "In a series circuit, the total potential difference is shared between the components. Identical bulbs share 6 V equally, so each gets 3 V.", "core"]
        ],
        gen: "sci-ohms-power"
      },
      {
        id: "gcse-infection-response",
        year: 10,
        name: "Infection & response",
        unit: "Biology",
        blurb: "Learn how pathogens cause disease and how the immune system and medicines fight back.",
        facts: [
          ["Pathogen", "Microorganism that causes disease, such as a bacterium, virus, fungus or protist"],
          ["Bacteria (disease)", "Microscopic cells that can reproduce rapidly and release toxins; treated with antibiotics"],
          ["Virus (disease)", "Non-living particle that reproduces inside a host cell and cannot be treated with antibiotics"],
          ["Viral diseases", "Measles, HIV and tobacco mosaic virus (TMV) are caused by viruses"],
          ["Fungal diseases", "Rose black spot in plants and athlete's foot in humans are caused by fungi"],
          ["Malaria", "Disease caused by a protist and spread by mosquito bites"],
          ["Non-specific defences", "Skin, mucus, cilia, stomach acid and tears stop pathogens from entering the body"],
          ["White blood cell actions", "Phagocytosis, producing antibodies and producing antitoxins to destroy pathogens"],
          ["Phagocytosis", "White blood cell engulfs and digests a pathogen"],
          ["Antibody", "Protein made by lymphocytes that binds to a specific antigen on a pathogen"],
          ["Antigen", "Molecule on the surface of a pathogen that triggers an immune response"],
          ["Memory cells", "White blood cells that remain after an infection and respond quickly to a later infection by the same pathogen"],
          ["Vaccination", "Introducing a dead or weakened pathogen to trigger an immune response and memory cells without causing disease"],
          ["Herd immunity", "Protection of unvaccinated people when a large proportion of the population is immune"],
          ["Antibiotic resistance", "Evolution of bacteria that are no longer killed by an antibiotic, often due to overuse or not completing a course"]
        ],
        extras: [
          ["Why do antibiotics not work on viral infections such as flu?", "Viruses reproduce inside host cells and are not bacteria, so antibiotics have no target.", ["Viruses are too large for antibiotics to enter.", "Antibiotics only work on fungal infections.", "Viruses have cell walls that block antibiotics."], "Antibiotics target structures and processes found in bacteria. Viruses use host cells to reproduce, so antibiotics cannot kill them.", "foundation"],
          ["Which white blood cell response is specific to a pathogen?", "Producing antibodies that fit the pathogen's antigens.", ["Phagocytosis of any pathogen.", "Producing mucus to trap microbes.", "Forming a scab over a wound."], "Antibodies are specific: each antibody fits one particular antigen. The other options are non-specific defences.", "core"],
          ["How does a vaccination create immunity?", "It triggers white blood cells to make memory cells without causing the disease.", ["It kills all bacteria in the body immediately.", "It gives the person antibiotics for life.", "It replaces red blood cells with white blood cells."], "A vaccine contains dead or weakened pathogens. These carry antigens, so the immune system makes antibodies and memory cells without the person becoming ill.", "foundation"],
          ["Why is it important to complete a full course of antibiotics?", "To kill all the bacteria, including those that are more resistant, reducing the chance of resistant strains surviving.", ["To make the illness last longer.", "To prevent the body from making memory cells.", "To make antibiotics work on viruses as well."], "Stopping early can leave the more resistant bacteria alive. These reproduce and pass on resistance alleles, making future infections harder to treat.", "core"],
          ["A new medicine is tested in a double-blind trial. What does double-blind mean?", "Neither the patients nor the doctors know who receives the drug or the placebo.", ["Both patients and doctors choose their own treatment.", "Only the patients do not know the dose.", "The drug is tested on two diseases at once."], "In a double-blind trial, the treatment is coded so that neither patients nor assessing doctors know who received the drug. This prevents bias in reporting results.", "core"],
          ["Which is a non-specific defence against pathogens?", "Stomach acid destroying swallowed bacteria", ["Memory cells recognising measles", "Antibodies binding to a specific antigen", "A vaccine causing memory cells to form"], "Stomach acid destroys many microbes regardless of type, so it is a non-specific defence. The other options are specific immune responses.", "foundation"],
          ["Malaria is caused by which type of pathogen, and how is it spread?", "A protist, spread by mosquito bites", ["A virus, spread by droplets in the air", "A fungus, spread by touching infected skin", "A bacterium, spread by contaminated food only"], "Malaria is caused by Plasmodium, a protist. Female mosquitoes of certain species spread it when they bite to feed on blood.", "core"],
          ["Why are memory cells important in the secondary immune response?", "They recognise the antigen and make antibodies faster and in greater amounts.", ["They engulf pathogens more slowly than before.", "They stop antibodies from being made.", "They prevent pathogens from entering through the skin."], "Memory cells remain in the body after an infection or vaccination. On a second exposure, they divide quickly and produce a fast, strong antibody response, often before symptoms appear.", "core"],
          ["Which plant disease is caused by a fungus?", "Rose black spot", ["Tobacco mosaic virus", "Malaria", "Measles"], "Rose black spot is a fungal disease that causes purple-black spots on leaves and reduces photosynthesis. TMV is viral.", "foundation"]
        ]
      },
      /* ───────────────────────── YEAR 11 ───────────────────────── */
      {
        id: "bioenergetics-homeostasis",
        year: 11,
        name: "Bioenergetics & homeostasis",
        unit: "Biology",
        blurb: "Connect photosynthesis, respiration, metabolism and the body's control systems.",
        facts: [
          ["Photosynthesis equation", "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (using light energy and chlorophyll)"],
          ["Limiting factors of photosynthesis", "Light intensity, carbon dioxide concentration and temperature"],
          ["Inverse-square law (light)", "Light intensity is inversely proportional to the square of the distance from the light source (I ∝ 1/d²)"],
          ["Aerobic respiration equation", "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O (+ energy)"],
          ["Anaerobic respiration in muscle", "glucose → lactic acid (+ energy), releasing much less energy than aerobic respiration"],
          ["Anaerobic respiration in yeast", "glucose → ethanol + carbon dioxide (+ energy), also called fermentation"],
          ["Metabolism", "Sum of all chemical reactions in a cell or organism, including building and breaking down molecules"],
          ["Homeostasis", "Regulation of internal conditions to keep a stable optimum for enzymes and cells"],
          ["Negative feedback", "A response that reverses a change from the set point, restoring the optimum level"],
          ["Thermoregulation", "Control of body temperature by the thermoregulatory centre in the hypothalamus"],
          ["Vasodilation", "Blood vessels near the skin widen to increase heat loss by radiation and convection when too hot"],
          ["Vasoconstriction", "Blood vessels near the skin narrow to reduce heat loss when too cold"],
          ["Blood glucose regulation", "Insulin lowers blood glucose by making liver and muscle cells store it as glycogen; glucagon raises it"],
          ["Type 1 diabetes", "Condition where the pancreas does not produce enough insulin, treated with insulin injections"],
          ["Type 2 diabetes", "Condition where body cells do not respond properly to insulin, linked to obesity and treated with diet and exercise"]
        ],
        extras: [
          ["Why does the rate of photosynthesis stop increasing when light intensity rises further?", "Another factor such as carbon dioxide concentration or temperature has become limiting.", ["The plant runs out of chlorophyll immediately.", "Light starts to inhibit all enzymes in the leaf.", "Photosynthesis becomes anaerobic in bright light."], "At high light intensity, light is no longer the limiting factor. The rate levels off because something else, such as carbon dioxide supply or temperature, limits how fast photosynthesis can happen.", "core"],
          ["What is the main role of insulin?", "It makes liver and muscle cells take up glucose and store it as glycogen, lowering blood glucose.", ["It makes the liver release glucose into the blood.", "It raises blood glucose after a meal.", "It breaks down glycogen into glucose."], "Insulin is released when blood glucose is too high. It stimulates liver and muscle cells to store glucose as glycogen, bringing glucose back down.", "core"],
          ["On a hot day, what happens to skin blood vessels and why?", "They vasodilate so more blood flows near the skin and more heat is lost by radiation.", ["They vasoconstrict to keep heat inside the body.", "They close completely to stop sweating.", "They constrict so less blood reaches the skin."], "Vasodilation widens arterioles near the skin surface. More warm blood flows close to the surface, so more thermal energy is lost by radiation and convection.", "foundation"],
          ["A person with type 2 diabetes is advised to lose weight and exercise. Why?", "It improves how body cells respond to insulin and helps control blood glucose.", ["It immediately increases insulin production in the pancreas to normal.", "It stops all glucose from entering the blood.", "It removes the body's need for glucose in cells."], "In type 2 diabetes, body cells respond poorly to insulin. Losing weight and exercising improves insulin sensitivity, so cells take up glucose more effectively.", "core"],
          ["Why is anaerobic respiration less efficient than aerobic respiration?", "Glucose is only partly broken down, releasing much less energy per glucose molecule.", ["It uses more oxygen than aerobic respiration.", "It produces glucose instead of breaking it down.", "It happens only in plant cells."], "In anaerobic respiration, glucose is not completely oxidised. Lactic acid or ethanol still contains stored chemical energy, so far less energy is released per glucose molecule.", "foundation"],
          ["Which statement about negative feedback is correct?", "A change from the set point triggers a response that brings the value back towards the set point.", ["It makes any change larger and larger.", "It keeps values constantly changing without control.", "It only works for blood glucose, not temperature."], "Negative feedback detects a deviation from the normal level and triggers an opposite response, returning the body to its set point.", "foundation"],
          ["Why do people with type 1 diabetes need insulin injections?", "Their pancreas cannot produce enough insulin to control blood glucose.", ["Their body cells no longer respond to any insulin.", "Their kidneys stop producing insulin.", "They cannot store any glycogen in their liver."], "Type 1 diabetes is caused by the pancreas not producing enough insulin. Injecting insulin replaces the missing hormone so cells can take up glucose.", "core"],
          ["A plant is grown in a greenhouse with extra carbon dioxide and warmth. Why does this increase crop growth?", "It increases the rate of photosynthesis, provided light is not limiting.", ["It increases only respiration in the leaves.", "It removes the plant's need for light.", "It lets the plant absorb carbon dioxide without light."], "Adding carbon dioxide and raising the temperature towards the optimum speeds up photosynthesis, as long as there is enough light. More glucose is made for growth.", "stretch"]
        ]
      },
      {
        id: "quantitative-chemical-changes",
        year: 11,
        name: "Quantitative chemistry & chemical changes",
        unit: "Chemistry",
        blurb: "Calculate moles, concentrations and yields, and explain energy changes and electrolysis.",
        facts: [
          ["Mole", "Amount of substance containing 6.02 × 10²³ particles"],
          ["Moles equation", "moles = mass ÷ relative formula mass (n = m ÷ Mr)"],
          ["Relative formula mass (Mr)", "Sum of the relative atomic masses of all atoms in a formula unit"],
          ["Avogadro constant", "6.02 × 10²³, the number of particles in one mole of a substance"],
          ["Concentration", "Amount of solute in a given volume of solution; concentration = moles ÷ volume (mol/dm³)"],
          ["Conservation of mass", "Total mass of reactants equals total mass of products in a closed system"],
          ["Limiting reactant", "Reactant that is completely used up first and limits the amount of product formed"],
          ["Percentage yield", "(actual yield ÷ theoretical yield) × 100%"],
          ["Theoretical yield", "Maximum mass of product that could be formed from the limiting reactant"],
          ["Atom economy", "(relative formula mass of desired products ÷ total relative formula mass of all reactants) × 100%"],
          ["Exothermic reaction (GCSE)", "Reaction that releases energy to the surroundings and has a negative enthalpy change (ΔH)"],
          ["Endothermic reaction (GCSE)", "Reaction that absorbs energy from the surroundings and has a positive enthalpy change (ΔH)"],
          ["Activation energy", "Minimum energy particles need to collide with for a reaction to occur"],
          ["Bond breaking and making", "Bond breaking is endothermic and bond making is exothermic"],
          ["Electrolysis", "Breakdown of an ionic compound, molten or in aqueous solution, using direct electric current"],
          ["OILRIG", "Oxidation Is Loss of electrons, Reduction Is Gain of electrons"]
        ],
        extras: [
          ["What is the relative formula mass of water, H₂O? (H = 1, O = 16)", "18", ["17", "20", "16"], "Mr = (2 × 1) + 16 = 18.", "foundation"],
          ["How many moles are in 44 g of carbon dioxide, CO₂? (Mr = 44)", "1 mol", ["44 mol", "0.5 mol", "1936 mol"], "Moles = mass ÷ Mr = 44 g ÷ 44 g/mol = 1 mol.", "foundation"],
          ["0.5 mol of solute is dissolved in 2 dm³ of solution. What is the concentration?", "0.25 mol/dm³", ["1 mol/dm³", "4 mol/dm³", "2.5 mol/dm³"], "Concentration = moles ÷ volume = 0.5 mol ÷ 2 dm³ = 0.25 mol/dm³.", "core"],
          ["In an experiment, the theoretical yield is 20 g and the actual yield is 15 g. What is the percentage yield?", "75%", ["133%", "5%", "30%"], "Percentage yield = (actual yield ÷ theoretical yield) × 100% = (15 ÷ 20) × 100% = 75%.", "foundation"],
          ["Which statement about bond energies is correct?", "Breaking bonds is endothermic and making bonds is exothermic.", ["Breaking bonds is exothermic and making bonds is endothermic.", "Both breaking and making bonds are exothermic.", "Both breaking and making bonds are endothermic."], "Energy must be supplied to break bonds, so bond breaking is endothermic. Energy is released when new bonds form, so bond making is exothermic.", "core"],
          ["In the electrolysis of molten sodium chloride, which product forms at the cathode (negative electrode)?", "Sodium metal", ["Chlorine gas", "Hydrogen gas", "Oxygen gas"], "Positive sodium ions gain electrons at the cathode (reduction): Na⁺ + e⁻ → Na. Chloride ions lose electrons at the anode to form chlorine gas.", "core"],
          ["Which half-equation represents oxidation?", "Fe²⁺ → Fe³⁺ + e⁻", ["Fe³⁺ + e⁻ → Fe²⁺", "Cl₂ + 2e⁻ → 2Cl⁻", "Na⁺ + e⁻ → Na"], "Oxidation is loss of electrons (OILRIG). In Fe²⁺ → Fe³⁺ + e⁻, an electron is lost. The other equations show gain of electrons (reduction).", "stretch"]
        ],
        gen: "sci-quant"
      },
      {
        id: "forces-motion",
        year: 11,
        name: "Forces & motion",
        unit: "Physics",
        blurb: "Apply Newton's laws and equations for acceleration, momentum, weight and springs.",
        facts: [
          ["Scalar", "Quantity with magnitude only, such as speed, distance, mass or energy"],
          ["Vector", "Quantity with magnitude and direction, such as velocity, displacement, force or acceleration"],
          ["Velocity", "Speed in a given direction; velocity = displacement ÷ time"],
          ["Acceleration", "Rate of change of velocity; acceleration = change in velocity ÷ time taken, measured in m/s²"],
          ["Resultant force (GCSE)", "Vector sum of all forces acting on an object; causes acceleration when unbalanced"],
          ["Newton's first law", "If the resultant force is zero, a stationary object stays still and a moving object keeps moving at constant velocity"],
          ["Newton's second law", "Resultant force = mass × acceleration (F = m a)"],
          ["Newton's third law", "For every action force there is an equal and opposite reaction force on a different object"],
          ["Weight equation (GCSE)", "weight = mass × gravitational field strength (W = m g); on Earth g = 9.8 N/kg"],
          ["Terminal velocity", "Constant maximum speed reached when drag forces equal weight, so the resultant force is zero"],
          ["Momentum", "Product of mass and velocity; momentum = mass × velocity, measured in kg m/s"],
          ["Conservation of momentum", "Total momentum before a collision or explosion equals total momentum after, in a closed system"],
          ["Stopping distance", "Thinking distance plus braking distance"],
          ["Hooke's law", "Force = spring constant × extension (F = k e), up to the limit of proportionality"],
          ["Elastic deformation", "Object returns to its original shape when the force is removed"],
          ["Inelastic deformation", "Object does not return to its original shape after the force is removed"]
        ],
        extras: [
          ["A car accelerates from 10 m/s to 30 m/s in 5 s. What is its acceleration?", "4 m/s²", ["8 m/s²", "20 m/s²", "2 m/s²"], "Acceleration = change in velocity ÷ time = (30 − 10) ÷ 5 = 20 ÷ 5 = 4 m/s².", "foundation"],
          ["A 1500 kg car has a resultant force of 3000 N acting on it. What is its acceleration?", "2 m/s²", ["0.5 m/s²", "1500 m/s²", "3 m/s²"], "From F = m a, acceleration = F ÷ m = 3000 N ÷ 1500 kg = 2 m/s².", "foundation"],
          ["A skydiver falls at terminal velocity. What is the resultant force on her?", "Zero, because air resistance equals her weight.", ["Equal to her weight, downwards.", "Equal to twice her weight, downwards.", "Equal to air resistance, downwards."], "At terminal velocity, speed is constant, so acceleration is zero. By Newton's second law, the resultant force must be zero: drag equals weight.", "core"],
          ["A 0.5 kg ball moves at 8 m/s. What is its momentum?", "4 kg m/s", ["16 kg m/s", "8.5 kg m/s", "0.06 kg m/s"], "Momentum = mass × velocity = 0.5 kg × 8 m/s = 4 kg m/s.", "foundation"],
          ["A spring has a spring constant of 200 N/m and stretches by 0.05 m. What force is needed?", "10 N", ["4000 N", "4 N", "205 N"], "From Hooke's law, F = k e = 200 N/m × 0.05 m = 10 N.", "core"],
          ["A moving car brakes and stops. What happens to its momentum?", "Momentum is transferred to the Earth and air by the braking forces; total momentum is conserved.", ["Momentum is destroyed by friction.", "Momentum turns into mass.", "Momentum doubles when the car stops."], "Momentum is conserved in a closed system. As the car slows, the Earth gains an equal and opposite amount of momentum through friction, though the change is too small to notice.", "stretch"],
          ["Why does a passenger lurch forward when a bus brakes suddenly?", "The passenger keeps moving due to inertia while the bus slows down.", ["A forward force pushes the passenger.", "Gravity pulls the passenger forward.", "The passenger's mass decreases."], "By Newton's first law, an object keeps moving at constant velocity unless a resultant force acts on it. The passenger continues forward while the bus slows.", "core"]
        ],
        gen: "sci-motion"
      },
      {
        id: "waves-radioactivity",
        year: 11,
        name: "Waves & radioactivity",
        unit: "Physics",
        blurb: "Use wave equations, compare nuclear radiation and model radioactive decay with half-life.",
        facts: [
          ["Wave speed equation (GCSE)", "wave speed = frequency × wavelength (v = f λ)"],
          ["Period (wave)", "Time for one complete wave cycle; period = 1 ÷ frequency, measured in seconds"],
          ["Ultrasound", "Sound waves above 20,000 Hz, used in medical imaging and distance measurement"],
          ["Echo sounding", "Using reflected ultrasound to calculate distance, where distance = speed × time ÷ 2"],
          ["Wave front", "Line joining points on a wave that are in phase"],
          ["Refraction (waves)", "Change in direction of a wave when its speed changes on entering a new medium"],
          ["Alpha particle", "Helium nucleus (2 protons and 2 neutrons) with charge +2, highly ionising and stopped by paper"],
          ["Beta particle", "Fast-moving electron emitted from the nucleus, charge −1, moderately ionising and stopped by aluminium"],
          ["Gamma ray (radioactivity)", "High-energy electromagnetic radiation emitted from the nucleus, weakly ionising and stopped by thick lead"],
          ["Ionising power", "Ability of nuclear radiation to knock electrons from atoms; alpha is most ionising and gamma least"],
          ["Penetrating power", "Ability to pass through materials; gamma is most penetrating and alpha least"],
          ["Half-life", "Time taken for the number of radioactive nuclei or the count rate to halve"],
          ["Radioactive decay", "Random process in which unstable nuclei emit radiation to become more stable"],
          ["Background radiation", "Low-level ionising radiation from natural sources such as radon gas, rocks, cosmic rays and medical uses"],
          ["Nuclear fission", "Splitting of a large unstable nucleus into two lighter nuclei, releasing energy and neutrons"],
          ["Nuclear fusion", "Joining of two light nuclei to form a heavier nucleus, releasing energy"]
        ],
        extras: [
          ["Which type of nuclear radiation is stopped by a sheet of paper?", "Alpha", ["Beta", "Gamma", "X-rays"], "Alpha particles are large and highly ionising, so they lose their energy quickly and are stopped by paper or a few centimetres of air.", "foundation"],
          ["Which type of nuclear radiation is the most ionising?", "Alpha", ["Beta", "Gamma", "Infrared"], "Alpha particles have a large charge and mass, so they knock electrons from atoms strongly along a short track. Gamma is the least ionising.", "foundation"],
          ["A radioactive source has a half-life of 6 hours. What fraction of its nuclei remains after 24 hours?", "1/16", ["1/4", "1/8", "1/2"], "24 hours is 24 ÷ 6 = 4 half-lives. The fraction remaining is (1/2)⁴ = 1/16.", "core"],
          ["A detector records 800 counts per minute from a source. After one half-life, what count rate is expected? (Ignore background radiation.)", "400 counts per minute", ["200 counts per minute", "1600 counts per minute", "0 counts per minute"], "Half-life is the time for the count rate to halve. Half of 800 is 400 counts per minute.", "foundation"],
          ["What is a beta particle?", "A fast-moving electron emitted from the nucleus.", ["A helium nucleus.", "A high-energy electromagnetic wave.", "A proton emitted from the nucleus."], "In beta decay, a neutron in the nucleus changes into a proton, and a fast-moving electron is emitted. The mass number stays the same and the atomic number increases by 1.", "core"],
          ["Why is gamma radiation used in radiotherapy?", "It is penetrating and can be focused to damage cancer cells inside the body.", ["It is stopped by skin, so it cannot reach tumours.", "It is the most ionising radiation, so it stays on the skin.", "It has no effect on living cells."], "Gamma rays pass through the body and can be directed at a tumour from several angles. The beams damage cancer cells, which are less able to repair DNA damage than healthy cells.", "core"],
          ["Which statement about nuclear fission is correct?", "A large nucleus splits into smaller nuclei and releases energy.", ["Two light nuclei join to form a heavier nucleus.", "A nucleus emits only a beta particle without releasing energy.", "Atoms share electrons to form covalent bonds."], "Nuclear fission is the splitting of a large, unstable nucleus, such as uranium-235, into two lighter nuclei. It releases a large amount of energy and more neutrons.", "foundation"],
          ["Which source contributes most to background radiation in the UK?", "Radon gas from rocks", ["Nuclear power stations", "Mobile phones", "Microwave ovens"], "Radon is a naturally occurring radioactive gas that seeps from rocks and soil into buildings. It is the largest single contributor to background radiation in the UK.", "core"]
        ],
        gen: "sci-waves-radio"
      },
      {
        id: "genetics-evolution",
        year: 11,
        name: "Genetics, variation & evolution",
        unit: "Biology",
        blurb: "Explain protein synthesis, meiosis, genetic engineering and natural selection.",
        facts: [
          ["Genome", "Entire genetic material of an organism"],
          ["DNA structure", "Double helix of two strands held together by complementary base pairs: A–T and C–G"],
          ["Protein synthesis", "DNA base sequence is copied into mRNA, which ribosomes use to assemble amino acids into a protein"],
          ["Genetic code", "Three bases (a codon) code for one amino acid; the code is non-overlapping and universal"],
          ["Mutation (GCSE)", "Change in the base sequence of DNA that may alter the protein coded for"],
          ["Meiosis (GCSE)", "Reduction division producing four genetically different haploid gametes with half the chromosome number"],
          ["Independent assortment", "Random alignment of chromosome pairs in meiosis I gives different combinations of alleles in gametes"],
          ["Crossing over", "Exchange of DNA between homologous chromosomes in meiosis I, creating new allele combinations"],
          ["Selective breeding", "Humans choose organisms with desirable traits to breed, reducing genetic variation over time"],
          ["Genetic engineering", "Transferring a gene from one organism to another using vectors such as plasmids"],
          ["Transgenic organism", "Organism that contains genes from another species"],
          ["Natural selection", "Organisms with inherited variations better suited to their environment survive and reproduce more, passing on those alleles"],
          ["Evolution", "Change in the inherited characteristics of a population over many generations"],
          ["Extinction", "Permanent loss of all members of a species"],
          ["Antibiotic resistance", "Evolution of bacteria that survive antibiotic treatment because of resistant alleles, which are passed to offspring"],
          ["Classification (three domains)", "Grouping organisms by shared features into the domains Archaea, Bacteria and Eukaryota"]
        ],
        extras: [
          ["In DNA, adenine pairs with which base?", "Thymine", ["Cytosine", "Guanine", "Uracil"], "In DNA, adenine (A) pairs with thymine (T) and cytosine (C) pairs with guanine (G). RNA uses uracil instead of thymine.", "foundation"],
          ["Why does genetic engineering use plasmids as vectors?", "Plasmids are small circular DNA molecules that can be cut open, given a new gene and inserted into bacteria.", ["Plasmids are proteins that kill bacteria.", "Plasmids are found only in plant chloroplasts.", "Plasmids carry RNA directly into the nucleus of any animal."], "Plasmids are small rings of bacterial DNA. Scientists cut them open with enzymes, insert a desired gene and put the plasmid back into a bacterium so it makes the protein.", "core"],
          ["A bacterium develops antibiotic resistance. Why does it survive when the antibiotic is used?", "It has an allele that lets it survive the antibiotic, and it passes this allele to its offspring.", ["It learns to resist the antibiotic during its lifetime and passes that learned skill on.", "It avoids the antibiotic by changing species.", "The antibiotic makes its DNA stronger."], "Resistance comes from a random mutation in the bacterial DNA. Bacteria with the resistant allele survive, reproduce and pass the allele on. Acquired characteristics are not inherited.", "core"],
          ["Which process creates genetically different gametes?", "Meiosis with crossing over and independent assortment", ["Mitosis", "Binary fission", "Cloning"], "Meiosis halves the chromosome number. Crossing over and independent assortment shuffle alleles, producing four genetically different gametes.", "foundation"],
          ["A farmer breeds only cows that produce the most milk. What is this called and what is a disadvantage?", "Selective breeding; it reduces genetic variation, so the herd may be more vulnerable to disease.", ["Natural selection; it increases genetic variation in every generation.", "Genetic engineering; it transfers genes between different species.", "Cloning; it makes every cow genetically different."], "Selective breeding chooses parents with desirable traits. Over generations, this reduces the gene pool, so a population may struggle if the environment changes or a new disease appears.", "core"],
          ["A population of moths lives on light-coloured bark. Birds eat dark moths more easily. Over time, most moths are light-coloured. What explains this?", "Natural selection: light moths are better camouflaged, survive and pass on their alleles.", ["Light moths choose to turn pale during their lifetime.", "Dark moths mutate to become light on purpose.", "The birds cause light moths to be born."], "There is variation in moth colour. On light bark, dark moths are eaten more often, so light moths survive and reproduce more. Their alleles become more common in the population.", "stretch"],
          ["Which sequence correctly describes protein synthesis?", "DNA base sequence → mRNA → ribosome joins amino acids → protein", ["Protein → mRNA → DNA → amino acid", "Amino acids → DNA → ribosome → mRNA", "mRNA → DNA → protein → ribosome"], "A copy of the gene's base sequence is made as mRNA. The mRNA leaves the nucleus and attaches to a ribosome, which joins amino acids in the correct order to make a protein.", "core"],
          ["The three-domain classification system groups organisms into which domains?", "Archaea, Bacteria and Eukaryota", ["Animals, Plants and Fungi", "Prokaryotes, Viruses and Protists", "Vertebrates, Invertebrates and Microbes"], "Modern classification uses three domains based on molecular evidence: Archaea, Bacteria and Eukaryota. Viruses are not included because they are not cells.", "foundation"],
          ["Why can a mutation in a gene change an organism's phenotype?", "It may change the amino acid sequence, altering the protein's shape or function.", ["It always kills the organism immediately.", "It changes the organism's species in one generation.", "It changes only body cells, never gametes."], "A gene's base sequence determines the amino acid sequence of a protein. A mutation can change the amino acids, which may change the protein's shape or activity and therefore the characteristic.", "stretch"]
        ]
      },
      {
        id: "ecology-biodiversity",
        year: 11,
        name: "Ecology & biodiversity",
        unit: "Biology",
        blurb: "Study ecosystems, energy flow, nutrient cycles, biodiversity and human impacts.",
        facts: [
          ["Ecosystem", "Community of living organisms interacting with each other and their non-living environment"],
          ["Abiotic factor", "Non-living condition that affects organisms, such as temperature, light, water or soil pH"],
          ["Biotic factor", "Living factor that affects organisms, such as food availability, predators, competition or disease"],
          ["Producer", "Organism that makes its own food by photosynthesis, starting every food chain"],
          ["Primary consumer", "Herbivore that feeds directly on producers"],
          ["Food chain", "Feeding relationship showing energy transfer from one organism to the next, such as grass → rabbit → fox"],
          ["Trophic level", "Position an organism occupies in a food chain or food web"],
          ["Biomass", "Dry mass of living material in an organism or trophic level"],
          ["Pyramid of biomass", "Diagram showing biomass at each trophic level, usually widest at the producers"],
          ["Carbon cycle", "Cycling of carbon between the atmosphere, living organisms, soil, oceans and fossil fuels through photosynthesis, respiration, combustion and decay"],
          ["Water cycle", "Continuous movement of water through evaporation, condensation, precipitation and transpiration"],
          ["Decomposer", "Microorganism or fungus that breaks down dead organisms and returns nutrients to the soil"],
          ["Biodiversity", "Variety of different species and the range of alleles within a population in an ecosystem"],
          ["Sustainable fishing", "Managing fish stocks so populations can replace what is caught, using quotas and suitable net mesh sizes"],
          ["Deforestation", "Large-scale removal of forests, reducing biodiversity and releasing stored carbon dioxide"],
          ["Global warming", "Increase in Earth's average temperature due to the enhanced greenhouse effect from greenhouse gases"]
        ],
        extras: [
          ["Why is only about 10% of energy transferred from one trophic level to the next?", "Most energy is lost through respiration, movement, heat and undigested waste.", ["Energy is destroyed by consumers.", "90% of the energy stays in the Sun.", "Producers absorb only 10% of sunlight."], "Energy is not destroyed, but most of it is transferred to the surroundings as heat during respiration and movement, or lost in waste. Only about 10% becomes biomass in the next level.", "core"],
          ["In the food chain grass → rabbit → fox, what is the fox?", "Secondary consumer and carnivore", ["Producer", "Primary consumer", "Decomposer"], "The rabbit is the primary consumer that eats the producer (grass). The fox eats the rabbit, so it is a secondary consumer and a carnivore.", "foundation"],
          ["Why do pyramids of biomass usually get narrower towards the top?", "Biomass is lost as energy at each level, so less biomass is supported at higher trophic levels.", ["Animals at the top are always larger than those below.", "Top predators have no predators of their own.", "Producers are always unicellular."], "At each level most energy is lost as heat, so less energy is available to build biomass. This supports less biomass at each higher trophic level.", "core"],
          ["Which process in the carbon cycle removes carbon dioxide from the atmosphere?", "Photosynthesis by plants", ["Respiration by animals", "Combustion of fossil fuels", "Decomposition of dead wood"], "Photosynthesis takes carbon dioxide from the air to make glucose. Respiration, combustion and decomposition all release carbon dioxide back into the atmosphere.", "foundation"],
          ["Which effect of deforestation is correct?", "It reduces biodiversity and releases carbon dioxide when trees are burned or decay.", ["It increases biodiversity and traps more carbon.", "It has no effect on the carbon cycle.", "It reduces atmospheric carbon dioxide."], "Clearing forests removes habitats and destroys food chains, lowering biodiversity. Burning or decaying trees also releases stored carbon as carbon dioxide.", "foundation"],
          ["Which method helps maintain biodiversity in a woodland?", "Leaving dead wood and trees of different ages to provide habitats.", ["Removing all dead wood and replanting only one tree species.", "Draining all the ponds in the wood.", "Spraying more pesticides on the trees."], "Dead wood, varied tree ages and mixed species create many habitats and food sources, supporting a wider range of organisms.", "core"],
          ["Which is an abiotic factor?", "Soil pH", ["Number of predators", "Competition for food", "A fungal disease"], "Abiotic factors are non-living features of the environment, such as soil pH, temperature and light. Predators, competition and disease are biotic factors.", "foundation"],
          ["Which process returns carbon dioxide to the atmosphere from living organisms?", "Respiration", ["Photosynthesis", "Transpiration", "Condensation"], "Respiration releases carbon dioxide as glucose is broken down to release energy. Transpiration and condensation move water, not carbon.", "foundation"]
        ],
        gen: "sci-ecology"
      }
    ]
  });

  function hoursText(t) {
    return t + (Number(t) === 1 ? " hour" : " hours");
  }

  function addUnique(out, used, make) {
    for (let i = 0; i < 400; i++) {
      const item = make();
      if (item && !used.has(item.q)) {
        used.add(item.q);
        out.push(item);
        return true;
      }
    }
    return false;
  }

  /* ───────── Year 7 generators ───────── */
  RB.registerGenerator("sci-speed", function (rng, H) {
    const out = [], used = new Set();
    const movers = ["cyclist", "runner", "car", "bus", "swimmer", "train", "delivery van", "horse rider", "sprinter", "kayaker", "skater", "tram"];
    for (let i = 0; i < 6; i++) {
      addUnique(out, used, function () {
        const t = rng.int(4, 20);
        const s = rng.int(3, 18);
        const d = s * t;
        return H.input("A " + movers[i] + " travels " + d + " m in " + t + " s. What is its average speed in metres per second?", s, "Average speed = distance ÷ time = " + d + " m ÷ " + t + " s = " + s + " m/s.", { diff: "foundation" });
      });
    }
    for (let i = 6; i < 9; i++) {
      addUnique(out, used, function () {
        const s = rng.int(4, 16);
        const t = rng.int(5, 20);
        const d = s * t;
        return H.input("A " + movers[i] + " moves at a steady speed of " + s + " m/s for " + t + " s. How far does it travel, in metres?", d, "Distance = speed × time = " + s + " m/s × " + t + " s = " + d + " m.", { diff: "core" });
      });
    }
    for (let i = 9; i < 12; i++) {
      addUnique(out, used, function () {
        const s = rng.int(3, 15);
        const t = rng.int(6, 25);
        const d = s * t;
        return H.input("A " + movers[i] + " travels " + d + " m at a steady speed of " + s + " m/s. How long does the journey take, in seconds?", t, "Time = distance ÷ speed = " + d + " m ÷ " + s + " m/s = " + t + " s.", { diff: "core" });
      });
    }
    return out;
  });

  RB.registerGenerator("sci-energy-cost", function (rng, H) {
    const out = [], used = new Set();
    const appliances = ["electric heater", "kettle", "microwave", "desktop computer", "washing machine", "tumble dryer"];
    const powers = [0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3];
    const times = [0.5, 1, 1.5, 2, 3, 4, 5, 6];
    for (let i = 0; i < 6; i++) {
      addUnique(out, used, function () {
        const p = rng.pick(powers);
        const t = rng.pick(times);
        const kwh = H.round(p * t, 2);
        return H.input("The " + appliances[i] + " has a power of " + p + " kW and is used for " + hoursText(t) + ". How many kilowatt-hours (kWh) of energy does it transfer?", kwh, "Energy transferred = power × time = " + p + " kW × " + t + " h = " + kwh + " kWh.", { diff: "foundation", tolerance: 0.001 });
      });
    }
    for (let i = 0; i < 6; i++) {
      addUnique(out, used, function () {
        const p = rng.pick(powers);
        const t = rng.pick(times);
        const price = rng.pick([28, 30, 32, 34]);
        const kwh = H.round(p * t, 2);
        const cost = H.round(kwh * price, 2);
        return H.input("Electricity costs " + price + " pence per kWh. The " + appliances[i] + " with a power of " + p + " kW is used for " + hoursText(t) + ". How much does it cost to run, in pence?", cost, "Energy used = " + p + " kW × " + t + " h = " + kwh + " kWh. Cost = " + kwh + " kWh × " + price + " p/kWh = " + cost + " p.", { diff: "core", tolerance: 0.01 });
      });
    }
    return out;
  });

  /* ───────── Year 8 generators ───────── */
  RB.registerGenerator("sci-atom-counts", function (rng, H) {
    const out = [], used = new Set();
    const isotopes = [
      { name: "lithium-7", z: 3, n: 4 },
      { name: "carbon-12", z: 6, n: 6 },
      { name: "carbon-13", z: 6, n: 7 },
      { name: "nitrogen-14", z: 7, n: 7 },
      { name: "oxygen-16", z: 8, n: 8 },
      { name: "fluorine-19", z: 9, n: 10 },
      { name: "sodium-23", z: 11, n: 12 },
      { name: "magnesium-24", z: 12, n: 12 },
      { name: "aluminium-27", z: 13, n: 14 },
      { name: "silicon-28", z: 14, n: 14 },
      { name: "phosphorus-31", z: 15, n: 16 },
      { name: "sulfur-32", z: 16, n: 16 },
      { name: "chlorine-35", z: 17, n: 18 },
      { name: "potassium-39", z: 19, n: 20 },
      { name: "calcium-40", z: 20, n: 20 }
    ];
    const chosen = rng.sample(isotopes, 10);
    chosen.forEach(function (iso, i) {
      const kind = i % 3;
      if (kind === 0) {
        out.push(H.input("A neutral atom of " + iso.name + " has " + iso.z + " protons. How many electrons does it have?", iso.z, "In a neutral atom, the number of electrons equals the number of protons. So it has " + iso.z + " electrons.", { diff: "foundation" }));
      } else if (kind === 1) {
        const mass = iso.z + iso.n;
        out.push(H.input("An atom of " + iso.name + " has a mass number of " + mass + " and an atomic number of " + iso.z + ". How many neutrons does it have?", iso.n, "Neutrons = mass number − atomic number = " + mass + " − " + iso.z + " = " + iso.n + ".", { diff: "foundation" }));
      } else {
        const mass = iso.z + iso.n;
        out.push(H.input("An atom of " + iso.name + " has " + iso.z + " protons and " + iso.n + " neutrons. What is its mass number?", mass, "Mass number = protons + neutrons = " + iso.z + " + " + iso.n + " = " + mass + ".", { diff: "core" }));
      }
    });
    return out;
  });

  RB.registerGenerator("sci-echo", function (rng, H) {
    const out = [], used = new Set();
    const speeds = [330, 340, 350];
    const times = [0.2, 0.4, 0.6, 0.8, 1.0, 1.2, 1.4, 1.6, 1.8, 2.0];
    for (let i = 0; i < 10; i++) {
      addUnique(out, used, function () {
        const v = rng.pick(speeds);
        const t = rng.pick(times);
        const total = H.round(v * t, 2);
        const dist = H.round(total / 2, 2);
        return H.input("A sound wave travels at " + v + " m/s. An echo returns after " + t + " s. How far away is the reflecting wall? Give your answer in metres.", dist, "In " + t + " s the sound travels " + v + " m/s × " + t + " s = " + total + " m there and back. The wall is half that distance: " + total + " m ÷ 2 = " + dist + " m.", { diff: i < 4 ? "foundation" : "core" });
      });
    }
    return out;
  });

  /* ───────── Year 9 generators ───────── */
  RB.registerGenerator("sci-magnification", function (rng, H) {
    const out = [], used = new Set();
    for (let i = 0; i < 6; i++) {
      addUnique(out, used, function () {
        const actualUm = rng.pick([5, 10, 20, 25, 40, 50]);
        const mag = rng.pick([100, 200, 250, 400, 500, 800, 1000, 2000]);
        const imgUm = actualUm * mag;
        const imageMm = H.round(imgUm / 1000, 3);
        return H.input("A cell is " + actualUm + " µm wide. In a micrograph its image is " + imageMm + " mm wide. What is the magnification?", mag, "Convert the image size to micrometres: " + imageMm + " mm × 1000 = " + imgUm + " µm. Magnification = image size ÷ actual size = " + imgUm + " ÷ " + actualUm + " = " + mag + ".", { diff: "foundation", tolerance: 0.01 });
      });
    }
    for (let i = 0; i < 4; i++) {
      addUnique(out, used, function () {
        const mag = rng.pick([200, 250, 400, 500, 800, 1000, 2000]);
        const imageMm = rng.pick([4, 5, 8, 10, 12, 16, 20, 25, 32, 40, 50]);
        const imgUm = imageMm * 1000;
        const actualUm = H.round(imgUm / mag, 2);
        if (actualUm < 1 || actualUm > 250 || Math.abs(actualUm * 2 - Math.round(actualUm * 2)) > 1e-9) return null;
        return H.input("An image of a cell is " + imageMm + " mm long at a magnification of " + mag + ". What is the actual length of the cell, in micrometres?", actualUm, "Image size = " + imageMm + " mm = " + imgUm + " µm. Actual size = image size ÷ magnification = " + imgUm + " µm ÷ " + mag + " = " + actualUm + " µm.", { diff: "core", tolerance: 0.01 });
      });
    }
    return out;
  });

  RB.registerGenerator("sci-efficiency", function (rng, H) {
    const out = [], used = new Set();
    const totals = [100, 200, 250, 400, 500, 800, 1000, 1200, 1600, 2000];
    const percents = [20, 25, 40, 50, 60, 75, 80, 90];
    for (let i = 0; i < 5; i++) {
      addUnique(out, used, function () {
        const total = rng.pick(totals);
        const pct = rng.pick(percents);
        const useful = H.round(total * pct / 100, 2);
        return H.input("A device is supplied with " + total + " J of energy and transfers " + useful + " J usefully. What is its efficiency as a percentage?", pct, "Efficiency = useful output energy ÷ total input energy × 100% = " + useful + " J ÷ " + total + " J × 100% = " + pct + "%.", { diff: "foundation", tolerance: 0.1 });
      });
    }
    for (let i = 0; i < 3; i++) {
      addUnique(out, used, function () {
        const total = rng.pick(totals);
        const pct = rng.pick(percents);
        const wasted = H.round(total * (100 - pct) / 100, 2);
        return H.input("A motor receives " + total + " J of energy and is " + pct + "% efficient. How much energy is wasted, in joules?", wasted, "Useful energy = " + pct + "/100 × " + total + " J = " + H.round(total * pct / 100, 2) + " J. Wasted energy = " + total + " J − " + H.round(total * pct / 100, 2) + " J = " + wasted + " J.", { diff: "core", tolerance: 0.01 });
      });
    }
    for (let i = 0; i < 4; i++) {
      addUnique(out, used, function () {
        const p = rng.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]);
        const t = rng.pick([0.5, 1, 1.5, 2, 3, 4, 5, 6]);
        const kwh = H.round(p * t, 2);
        return H.input("An appliance has a power rating of " + p + " kW. How many kilowatt-hours (kWh) of energy does it use in " + hoursText(t) + "?", kwh, "Energy transferred = power × time = " + p + " kW × " + t + " h = " + kwh + " kWh.", { diff: "core", tolerance: 0.001 });
      });
    }
    return out;
  });

  RB.registerGenerator("sci-wave-equation", function (rng, H) {
    const out = [], used = new Set();
    const freqs = [5, 8, 10, 12, 16, 20, 25, 40, 50, 60, 80, 100, 120];
    const lengths = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8];
    for (let i = 0; i < 6; i++) {
      addUnique(out, used, function () {
        const f = rng.pick(freqs);
        const l = rng.pick(lengths);
        const v = H.round(f * l, 2);
        return H.input("A wave has a frequency of " + f + " Hz and a wavelength of " + l + " m. What is its wave speed, in metres per second?", v, "Wave speed = frequency × wavelength = " + f + " Hz × " + l + " m = " + v + " m/s.", { diff: "foundation", tolerance: 0.01 });
      });
    }
    for (let i = 0; i < 3; i++) {
      addUnique(out, used, function () {
        const f = rng.pick([4, 5, 8, 10, 12, 20, 25, 40, 50, 60, 100]);
        const l = rng.pick([0.5, 1, 2, 2.5, 4, 5]);
        const v = H.round(f * l, 2);
        return H.input("A wave travels at " + v + " m/s and has a wavelength of " + l + " m. What is its frequency, in hertz?", f, "Frequency = wave speed ÷ wavelength = " + v + " m/s ÷ " + l + " m = " + f + " Hz.", { diff: "core", tolerance: 0.01 });
      });
    }
    for (let i = 0; i < 3; i++) {
      addUnique(out, used, function () {
        const f = rng.pick([4, 5, 8, 10, 12, 20, 25, 40, 50, 60, 100]);
        const l = rng.pick([0.5, 1, 2, 2.5, 4, 5]);
        const v = H.round(f * l, 2);
        return H.input("A wave has a frequency of " + f + " Hz and travels at " + v + " m/s. What is its wavelength, in metres?", l, "Wavelength = wave speed ÷ frequency = " + v + " m/s ÷ " + f + " Hz = " + l + " m.", { diff: "core", tolerance: 0.01 });
      });
    }
    return out;
  });

  /* ───────── Year 10 generators ───────── */
  RB.registerGenerator("sci-magnification-gcse", function (rng, H) {
    const out = [], used = new Set();
    for (let i = 0; i < 6; i++) {
      addUnique(out, used, function () {
        const actualUm = rng.pick([2, 4, 5, 8, 10, 20, 25, 50, 100]);
        const mag = rng.pick([100, 200, 250, 400, 500, 1000, 2000, 4000]);
        const imgUm = actualUm * mag;
        const imageMm = H.round(imgUm / 1000, 4);
        return H.input("A bacterium is " + actualUm + " µm long. On a micrograph its image is " + imageMm + " mm long. What is the magnification?", mag, "Convert the image size to micrometres: " + imageMm + " mm × 1000 = " + imgUm + " µm. Magnification = image size ÷ actual size = " + imgUm + " ÷ " + actualUm + " = " + mag + ".", { diff: "foundation", tolerance: 0.01 });
      });
    }
    for (let i = 0; i < 2; i++) {
      addUnique(out, used, function () {
        const mag = rng.pick([200, 250, 400, 500, 800, 1000, 2000]);
        const imageMm = rng.pick([5, 10, 12, 20, 25, 30, 40, 50, 60]);
        const imgUm = imageMm * 1000;
        const actualUm = H.round(imgUm / mag, 2);
        if (actualUm < 1 || actualUm > 500) return null;
        return H.input("An image of a cell is " + imageMm + " mm long. The magnification is " + mag + ". What is the actual length of the cell, in micrometres?", actualUm, "Image size = " + imageMm + " mm = " + imgUm + " µm. Actual size = image size ÷ magnification = " + imgUm + " µm ÷ " + mag + " = " + actualUm + " µm.", { diff: "core", tolerance: 0.01 });
      });
    }
    for (let i = 0; i < 2; i++) {
      addUnique(out, used, function () {
        const actualUm = rng.pick([5, 10, 20, 25, 40, 50, 80, 100]);
        const mag = rng.pick([100, 200, 250, 400, 500, 1000]);
        const imgUm = actualUm * mag;
        const imageMm = H.round(imgUm / 1000, 3);
        return H.input("A cell is actually " + actualUm + " µm long. It is viewed at a magnification of " + mag + ". What is the length of its image on the micrograph, in millimetres?", imageMm, "Image size = actual size × magnification = " + actualUm + " µm × " + mag + " = " + imgUm + " µm. Divide by 1000 to convert to millimetres: " + imageMm + " mm.", { diff: "core", tolerance: 0.001 });
      });
    }
    return out;
  });

  RB.registerGenerator("sci-subatomic-gcse", function (rng, H) {
    const out = [];
    const isotopes = [
      { name: "lithium-7", z: 3, n: 4 },
      { name: "carbon-12", z: 6, n: 6 },
      { name: "carbon-13", z: 6, n: 7 },
      { name: "carbon-14", z: 6, n: 8 },
      { name: "nitrogen-14", z: 7, n: 7 },
      { name: "nitrogen-15", z: 7, n: 8 },
      { name: "oxygen-16", z: 8, n: 8 },
      { name: "oxygen-18", z: 8, n: 10 },
      { name: "fluorine-19", z: 9, n: 10 },
      { name: "neon-20", z: 10, n: 10 },
      { name: "sodium-23", z: 11, n: 12 },
      { name: "magnesium-24", z: 12, n: 12 },
      { name: "magnesium-25", z: 12, n: 13 },
      { name: "aluminium-27", z: 13, n: 14 },
      { name: "silicon-28", z: 14, n: 14 },
      { name: "phosphorus-31", z: 15, n: 16 },
      { name: "sulfur-32", z: 16, n: 16 },
      { name: "chlorine-35", z: 17, n: 18 },
      { name: "chlorine-37", z: 17, n: 20 },
      { name: "potassium-39", z: 19, n: 20 },
      { name: "calcium-40", z: 20, n: 20 }
    ];
    const chosen = rng.sample(isotopes, 12);
    chosen.forEach(function (iso, i) {
      const kind = i % 3;
      const mass = iso.z + iso.n;
      if (kind === 0) {
        out.push(H.input("An atom of " + iso.name + " has " + iso.z + " protons and a mass number of " + mass + ". How many neutrons does it have?", iso.n, "Neutrons = mass number − number of protons = " + mass + " − " + iso.z + " = " + iso.n + ".", { diff: "foundation" }));
      } else if (kind === 1) {
        out.push(H.input("A neutral atom of " + iso.name + " has " + iso.z + " protons. How many electrons does it have?", iso.z, "In a neutral atom, electrons = protons. So the atom has " + iso.z + " electrons.", { diff: "foundation" }));
      } else {
        out.push(H.input("An atom of " + iso.name + " has " + iso.z + " protons and " + iso.n + " neutrons. What is its mass number?", mass, "Mass number = protons + neutrons = " + iso.z + " + " + iso.n + " = " + mass + ".", { diff: "core" }));
      }
    });
    return out;
  });

  RB.registerGenerator("sci-ohms-power", function (rng, H) {
    const out = [], used = new Set();
    const currents = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5];
    const resistances = [4, 5, 6, 8, 10, 12, 15, 20];
    for (let i = 0; i < 4; i++) {
      addUnique(out, used, function () {
        const I = rng.pick(currents);
        const R = rng.pick(resistances);
        const V = H.round(I * R, 4);
        return H.input("A resistor has a resistance of " + R + " Ω and a current of " + I + " A flows through it. What is the potential difference across the resistor, in volts?", V, "Use V = I R: potential difference = " + I + " A × " + R + " Ω = " + V + " V.", { diff: "foundation", tolerance: 0.001 });
      });
    }
    for (let i = 0; i < 3; i++) {
      addUnique(out, used, function () {
        const I = rng.pick(currents);
        const R = rng.pick(resistances);
        const V = H.round(I * R, 4);
        return H.input("A resistor of " + R + " Ω is connected across a " + V + " V supply. What current flows through it, in amperes?", I, "From V = I R, current = potential difference ÷ resistance = " + V + " V ÷ " + R + " Ω = " + I + " A.", { diff: "core", tolerance: 0.001 });
      });
    }
    for (let i = 0; i < 3; i++) {
      addUnique(out, used, function () {
        const V = rng.pick([3, 5, 6, 9, 12, 24, 230]);
        const I = rng.pick([0.5, 1, 2, 3, 4, 5]);
        const P = H.round(V * I, 4);
        return H.input("A device connected to a " + V + " V supply draws a current of " + I + " A. What is its power, in watts?", P, "Use P = V I: power = " + V + " V × " + I + " A = " + P + " W.", { diff: "core", tolerance: 0.001 });
      });
    }
    for (let i = 0; i < 2; i++) {
      addUnique(out, used, function () {
        const P = rng.pick([40, 60, 100, 250, 500, 800, 1000, 2000]);
        const t = rng.pick([10, 20, 30, 60, 120, 300]);
        const E = P * t;
        return H.input("An appliance with a power of " + P + " W is used for " + t + " s. How much energy is transferred, in joules?", E, "Energy transferred = power × time = " + P + " W × " + t + " s = " + E + " J.", { diff: "core" });
      });
    }
    for (let i = 0; i < 2; i++) {
      addUnique(out, used, function () {
        const I = rng.pick(currents);
        const t = rng.pick([10, 20, 30, 60, 120, 300]);
        const Q = H.round(I * t, 2);
        return H.input("A current of " + I + " A flows for " + t + " s. What charge is transferred, in coulombs?", Q, "Charge = current × time = " + I + " A × " + t + " s = " + Q + " C.", { diff: "core", tolerance: 0.01 });
      });
    }
    return out;
  });

  /* ───────── Year 11 generators ───────── */
  RB.registerGenerator("sci-quant", function (rng, H) {
    const out = [], used = new Set();
    const formulas = [
      { formula: "H₂O", given: "H = 1, O = 16", calc: "(2 × 1) + 16", mr: 18 },
      { formula: "CO₂", given: "C = 12, O = 16", calc: "12 + (2 × 16)", mr: 44 },
      { formula: "NaCl", given: "Na = 23, Cl = 35.5", calc: "23 + 35.5", mr: 58.5 },
      { formula: "CH₄", given: "C = 12, H = 1", calc: "12 + (4 × 1)", mr: 16 },
      { formula: "CaCO₃", given: "Ca = 40, C = 12, O = 16", calc: "40 + 12 + (3 × 16)", mr: 100 },
      { formula: "NaOH", given: "Na = 23, O = 16, H = 1", calc: "23 + 16 + 1", mr: 40 },
      { formula: "NH₃", given: "N = 14, H = 1", calc: "14 + (3 × 1)", mr: 17 },
      { formula: "O₂", given: "O = 16", calc: "2 × 16", mr: 32 },
      { formula: "MgO", given: "Mg = 24, O = 16", calc: "24 + 16", mr: 40 }
    ];
    rng.sample(formulas, 3).forEach(function (f) {
      out.push(H.input("What is the relative formula mass (Mr) of " + f.formula + "? (Use " + f.given + ".)", f.mr, "Mr = " + f.calc + " = " + f.mr + ".", { diff: "foundation", tolerance: 0.01 }));
    });
    const molesData = [
      { sub: "water (H₂O)", mass: 36, mr: 18, n: 2 },
      { sub: "carbon dioxide (CO₂)", mass: 44, mr: 44, n: 1 },
      { sub: "sodium hydroxide (NaOH)", mass: 8, mr: 40, n: 0.2 },
      { sub: "calcium carbonate (CaCO₃)", mass: 20, mr: 100, n: 0.2 },
      { sub: "oxygen gas (O₂)", mass: 64, mr: 32, n: 2 },
      { sub: "hydrogen gas (H₂)", mass: 4, mr: 2, n: 2 },
      { sub: "methane (CH₄)", mass: 8, mr: 16, n: 0.5 },
      { sub: "ammonia (NH₃)", mass: 34, mr: 17, n: 2 },
      { sub: "magnesium oxide (MgO)", mass: 10, mr: 40, n: 0.25 }
    ];
    rng.sample(molesData, 3).forEach(function (d) {
      out.push(H.input("How many moles are in " + d.mass + " g of " + d.sub + "? (Mr = " + d.mr + ")", d.n, "Moles = mass ÷ relative formula mass = " + d.mass + " g ÷ " + d.mr + " g/mol = " + d.n + " mol.", { diff: "foundation", tolerance: 0.001 }));
    });
    const concData = [
      { n: 0.5, v: 2, c: 0.25 }, { n: 2, v: 4, c: 0.5 }, { n: 3, v: 1.5, c: 2 },
      { n: 0.25, v: 0.5, c: 0.5 }, { n: 1.5, v: 3, c: 0.5 }, { n: 0.4, v: 2, c: 0.2 },
      { n: 0.8, v: 0.4, c: 2 }, { n: 0.2, v: 0.5, c: 0.4 }, { n: 1.2, v: 4, c: 0.3 }
    ];
    rng.sample(concData, 3).forEach(function (d) {
      out.push(H.input("A student dissolves " + d.n + " mol of solute in enough water to make " + d.v + " dm³ of solution. What is the concentration, in mol/dm³?", d.c, "Concentration = moles ÷ volume = " + d.n + " mol ÷ " + d.v + " dm³ = " + d.c + " mol/dm³.", { diff: "core", tolerance: 0.001 }));
    });
    const yieldData = [
      { theo: 20, actual: 15, pct: 75 }, { theo: 40, actual: 30, pct: 75 }, { theo: 50, actual: 40, pct: 80 },
      { theo: 80, actual: 60, pct: 75 }, { theo: 25, actual: 20, pct: 80 }, { theo: 100, actual: 85, pct: 85 },
      { theo: 200, actual: 150, pct: 75 }, { theo: 60, actual: 45, pct: 75 }, { theo: 50, actual: 35, pct: 70 }
    ];
    rng.sample(yieldData, 3).forEach(function (d) {
      out.push(H.input("A reaction has a theoretical yield of " + d.theo + " g and an actual yield of " + d.actual + " g. What is the percentage yield?", d.pct, "Percentage yield = (actual yield ÷ theoretical yield) × 100% = (" + d.actual + " ÷ " + d.theo + ") × 100% = " + d.pct + "%.", { diff: "core", tolerance: 0.1 }));
    });
    const economyData = [
      { total: 100, desired: 60 }, { total: 80, desired: 20 }, { total: 50, desired: 40 },
      { total: 120, desired: 30 }, { total: 200, desired: 150 }, { total: 150, desired: 90 }
    ];
    rng.sample(economyData, 2).forEach(function (d) {
      const pct = H.round(d.desired / d.total * 100, 2);
      out.push(H.input("In a reaction, the total relative formula mass of all reactants is " + d.total + " and the relative formula mass of the desired product is " + d.desired + ". What is the atom economy, as a percentage?", pct, "Atom economy = (Mr of desired product ÷ total Mr of reactants) × 100% = (" + d.desired + " ÷ " + d.total + ") × 100% = " + pct + "%.", { diff: "stretch", tolerance: 0.1 }));
    });
    return out;
  });

  RB.registerGenerator("sci-motion", function (rng, H) {
    const out = [], used = new Set();
    const masses = [2, 4, 5, 10, 20, 50, 500, 800, 1200, 1500];
    const accels = [0.5, 1, 2, 2.5, 3, 4, 5, 6, 8];
    for (let i = 0; i < 3; i++) {
      addUnique(out, used, function () {
        const m = rng.pick(masses);
        const a = rng.pick(accels);
        const F = H.round(m * a, 2);
        return H.input("A resultant force acts on an object of mass " + m + " kg and gives it an acceleration of " + a + " m/s². What is the resultant force, in newtons?", F, "Use Newton's second law, F = m a: resultant force = " + m + " kg × " + a + " m/s² = " + F + " N.", { diff: "foundation", tolerance: 0.01 });
      });
    }
    for (let i = 0; i < 3; i++) {
      addUnique(out, used, function () {
        const m = rng.pick(masses);
        const W = H.round(m * 9.8, 2);
        return H.input("Use g = 9.8 N/kg. What is the weight, in newtons, of an object with a mass of " + m + " kg?", W, "Weight = mass × gravitational field strength = " + m + " kg × 9.8 N/kg = " + W + " N.", { diff: "foundation", tolerance: 0.01 });
      });
    }
    const vehicles = ["cyclist", "car", "runner"];
    for (let i = 0; i < 2; i++) {
      addUnique(out, used, function () {
        const t = rng.pick([2, 4, 5, 8, 10]);
        const a = rng.pick([2, 3, 4, 5, 6]);
        const u = rng.pick([0, 5, 10, 15, 20]);
        const v = u + a * t;
        return H.input("A " + vehicles[i] + " speeds up from " + u + " m/s to " + v + " m/s in " + t + " s. What is the acceleration, in m/s²?", a, "Acceleration = change in velocity ÷ time taken = (" + v + " − " + u + ") m/s ÷ " + t + " s = " + a + " m/s².", { diff: "core", tolerance: 0.01 });
      });
    }
    for (let i = 0; i < 2; i++) {
      addUnique(out, used, function () {
        const m = rng.pick([0.5, 1, 2, 4, 5, 10, 20]);
        const v = rng.pick([2, 4, 6, 8, 10, 12, 15, 20]);
        const ke = H.round(0.5 * m * v * v, 2);
        return H.input("What is the kinetic energy, in joules, of an object of mass " + m + " kg moving at " + v + " m/s?", ke, "Kinetic energy = ½ m v² = 0.5 × " + m + " kg × (" + v + " m/s)² = " + ke + " J.", { diff: "core", tolerance: 0.01 });
      });
    }
    for (let i = 0; i < 2; i++) {
      addUnique(out, used, function () {
        const m = rng.pick([0.5, 1, 2, 3, 5, 10, 20]);
        const h = rng.pick([1, 1.5, 2, 2.5, 3, 4, 5, 6]);
        const gpe = H.round(m * 9.8 * h, 2);
        return H.input("Use g = 9.8 N/kg. An object of mass " + m + " kg is lifted by " + h + " m. How much gravitational potential energy does it gain, in joules?", gpe, "Gain in gravitational potential energy = m g h = " + m + " kg × 9.8 N/kg × " + h + " m = " + gpe + " J.", { diff: "core", tolerance: 0.01 });
      });
    }
    for (let i = 0; i < 2; i++) {
      addUnique(out, used, function () {
        const m = rng.pick([0.1, 0.2, 0.5, 1, 2, 4, 5, 10]);
        const v = rng.pick([2, 3, 4, 5, 6, 8, 10, 12]);
        const p = H.round(m * v, 2);
        return H.input("What is the momentum, in kg m/s, of an object of mass " + m + " kg moving at " + v + " m/s?", p, "Momentum = mass × velocity = " + m + " kg × " + v + " m/s = " + p + " kg m/s.", { diff: "foundation", tolerance: 0.01 });
      });
    }
    return out;
  });

  RB.registerGenerator("sci-waves-radio", function (rng, H) {
    const out = [], used = new Set();
    for (let i = 0; i < 4; i++) {
      addUnique(out, used, function () {
        const f = rng.pick([2, 4, 5, 8, 10, 20, 25, 40, 50, 80, 100]);
        const l = rng.pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]);
        const v = H.round(f * l, 2);
        return H.input("A wave has a frequency of " + f + " Hz and a wavelength of " + l + " m. What is its speed, in metres per second?", v, "Wave speed = frequency × wavelength = " + f + " Hz × " + l + " m = " + v + " m/s.", { diff: "foundation", tolerance: 0.01 });
      });
    }
    for (let i = 0; i < 2; i++) {
      addUnique(out, used, function () {
        const f = rng.pick([2, 4, 5, 10, 20, 25, 50, 100]);
        const T = H.round(1 / f, 4);
        return H.input("A wave has a frequency of " + f + " Hz. What is its period, in seconds?", T, "Period = 1 ÷ frequency = 1 ÷ " + f + " Hz = " + T + " s.", { diff: "core", tolerance: 0.0001 });
      });
    }
    for (let i = 0; i < 4; i++) {
      addUnique(out, used, function () {
        const halfLife = rng.pick([2, 3, 4, 5, 6, 8, 10, 12]);
        const n = rng.int(1, 4);
        const initial = rng.pick([80, 160, 240, 320, 400, 640, 800, 1200]);
        const time = halfLife * n;
        const remaining = H.round(initial / Math.pow(2, n), 2);
        return H.input("A radioactive sample has a mass of " + initial + " g and a half-life of " + halfLife + " hours. What mass of the radioactive isotope remains after " + time + " hours?", remaining, "Number of half-lives = " + time + " h ÷ " + halfLife + " h = " + n + ". Remaining mass = " + initial + " g ÷ 2^" + n + " = " + remaining + " g.", { diff: "core", tolerance: 0.01 });
      });
    }
    for (let i = 0; i < 2; i++) {
      addUnique(out, used, function () {
        const v = 1500;
        const t = rng.pick([0.04, 0.08, 0.12, 0.16, 0.2, 0.24, 0.3, 0.4]);
        const total = H.round(v * t, 2);
        const depth = H.round(total / 2, 2);
        return H.input("An ultrasound pulse sent from a ship reflects from the seabed and returns after " + t + " s. Sound travels at 1500 m/s in water. How deep is the water, in metres?", depth, "Total distance travelled by the pulse = speed × time = 1500 m/s × " + t + " s = " + total + " m. The pulse travels down and back, so depth = " + total + " m ÷ 2 = " + depth + " m.", { diff: "stretch", tolerance: 0.01 });
      });
    }
    return out;
  });

  RB.registerGenerator("sci-ecology", function (rng, H) {
    const out = [], used = new Set();
    const quadrats = [0.25, 0.5, 1, 2];
    for (let i = 0; i < 4; i++) {
      addUnique(out, used, function () {
        const count = rng.int(6, 28);
        const q = rng.pick(quadrats);
        const field = rng.pick([50, 100, 200, 400, 500, 1000]);
        const numQuadrats = H.round(field / q, 2);
        const total = H.round(count * numQuadrats, 2);
        return H.input("A student counts " + count + " daisies in one " + q + " m² quadrat. The field has an area of " + field + " m². Estimate the total number of daisies in the field.", total, "Number of quadrats that fit in the field = " + field + " m² ÷ " + q + " m² = " + numQuadrats + ". Estimated total = " + count + " × " + numQuadrats + " = " + total + " daisies.", { diff: "core", tolerance: 0.01 });
      });
    }
    for (let i = 0; i < 3; i++) {
      addUnique(out, used, function () {
        const base = rng.pick([2000, 5000, 10000, 20000, 50000, 100000, 250000]);
        const received = H.round(base * 0.1, 2);
        return H.input("Producers in a food chain store " + base + " kJ of energy. If 10% of the energy is transferred to primary consumers, how much energy do the primary consumers receive, in kJ?", received, "Energy transferred = 10% of " + base + " kJ = 0.10 × " + base + " kJ = " + received + " kJ.", { diff: "foundation", tolerance: 0.01 });
      });
    }
    for (let i = 0; i < 3; i++) {
      addUnique(out, used, function () {
        const base = rng.pick([5000, 10000, 20000, 50000, 100000, 200000, 500000]);
        const first = H.round(base * 0.1, 2);
        const second = H.round(first * 0.1, 2);
        return H.input("Producers in a food chain store " + base + " kJ of energy. If 10% of the energy is transferred at each level, how much energy reaches the secondary consumers, in kJ?", second, "Primary consumers receive 10% of " + base + " kJ = " + first + " kJ. Secondary consumers receive 10% of " + first + " kJ = " + second + " kJ.", { diff: "stretch", tolerance: 0.01 });
      });
    }
    return out;
  });
})();
