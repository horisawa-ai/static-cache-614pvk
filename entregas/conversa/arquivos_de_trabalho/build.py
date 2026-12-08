import json
A="one anatomical specimen only, one continuous anatomically coherent body structure within one coherent anatomical scope, one dominant physical scale, anatomically correct cut-plane relationships and natural occlusion, realistic regional proportions and preserved topology, conservative morphology matching the current scene, stable major vessel and duct connectivity, restrained anatomically correct branching density, biologically plausible human tissue materials, true anatomy-specific coloration with rich blush-pink, rose-pink and pink-beige emphasis only where physiologically appropriate, vivid realistic local color separation, physically based high-fidelity medical CGI, restrained anatomically appropriate subsurface scattering and translucency, controlled luminous specular micro-highlights and subtle biological surface sheen, warm rosy-golden clinical illumination with clear subject-background separation, medically readable depth of field, attention-grabbing yet anatomically faithful presentation, visually satisfying mesmerizing medical-ASMR rhythm, single continuous full-frame image, one camera viewpoint, one coherent anatomical environment, one moment in time, unified medical educational composition"
B="premium stylized clinical 3D medical physiological explainer, polished educational CGI, atlas-faithful anatomical geometry, anatomically correct pathway and flow direction, stable laterality, stable tissue layers and landmarks, controlled educational tissue materials, clean softly detailed tissue surfaces with restrained soft highlights, high-key soft clinical lighting, one unmistakable physiological focal point, clinically neutral educational presentation"
BEXT=B.replace("high-key soft clinical lighting,","sky-blue to cyan clinical studio ambience, high-key soft clinical lighting,")
CI="the continuous regional anatomical host fills the canvas edge-to-edge, the anatomical field continues beyond the image borders, the target structure sits in situ within the largest coherent continuous regional anatomy that keeps it readable, living surrounding tissue is the background on every side and stays connected to the target structure all around, the frame is cropped into the anatomy so the viewer feels inside a continuous anatomical environment, the medically relevant structure is emphasized through composition and light at its correct body proportion, physiologically correct, proportionally realistic, restrained and true to life"
CE="the body region fills the canvas edge-to-edge and continues beyond the image borders, the target structure sits in situ on the living body at its correct proportion, any visible background is a soft sky-blue to cyan clinical studio tone kept to the small gaps around the body, the medically relevant structure is emphasized through composition and light at its correct body proportion, physiologically correct, proportionally realistic, restrained and true to life"
TAIL_I=", ".join([A,B,CI,"vertical 9:16"])
TAIL_E=", ".join([A,BEXT,CE,"vertical 9:16"])

# bible phrases
HAND="small human infant hand with soft pink-beige skin, fine palmar creases and a subtle vascular blush beneath the epidermis, short soft nails pale pearl-pink"
PLATE="embryonic hand plate as a smooth translucent rose-pink paddle with five faint darker digital rays running through it, interdigital tissue pale blush-pink and softly translucent between the rays"
CELLS="interdigital mesenchymal cells as rounded pale pink cells with lilac-violet nuclei held in a fine translucent pale rose extracellular matrix"
BMP="BMP signalling protein as a compact golden-amber protein form"
REC="receptor as a compact pale rose-mauve protein form seated in the membrane"
APO="apoptotic cell shrinking and breaking into smooth translucent pearl-pink membrane blebs with condensed violet chromatin inside"
MAC="macrophage as a larger pale lilac cell extending soft rounded pseudopods"
GREM="Gremlin antagonist protein as a compact pale lilac-violet protein form"
DUCK="duck foot with finely scaled orange-amber skin, three long toes joined by a thin translucent orange interdigital web with fine radiating vessels, small dark curved claws"
LI="clinically bright illumination with warm-rosy bias, soft contact shadows to reveal curvature"
LE="high-key soft clinical lighting with soft contact shadows"

cams={
"A":("locked procedural camera slightly pushed in along the {ax}","shallow-to-moderate depth of field keeping {focus} in clear focus"),
"B":("locked camera slightly advanced along the {ax}","shallow depth of field to emphasize {focus}"),
"C":("locked procedural camera with a subtle controlled axial push-in, oblique three-quarter angle","soft shadows to emphasize three-dimensional curvature of {focus}"),
}
plane={"A":"extreme macro wide view of","B":"extreme macro close-up of","C":"extreme macro oblique view of"}

S=[
 # n, ext?, mode, scope, subject per cam, instant, landmarks, staging, materials, ax, focus, purpose
 (1,True,"in situ regional anatomy","local/organ","{p} a small human infant hand held upright with the palm facing the camera and five fingers spread apart, centered in the frame",
  "five fully separated fingers spread in a relaxed fan with clean open web spaces between every finger",
  "thumb on the left side of the frame, little finger on the right side of the frame, wrist entering from the bottom edge of the frame",
  "healthy fully formed infant hand, every web space open and smooth, clean calm presentation",
  HAND, "palm axis", "the open web spaces between the fingers", "how separate fingers form a healthy human hand",LE),
 (2,False,"sectional cutaway anatomy","cellular/tissue","{p} the translucent interdigital tissue between two developing finger rays of an embryonic hand",
  "a soft band of interdigital tissue between two finger rays where scattered cells have begun to shrink in a calm orderly pattern near the distal edge",
  "one finger ray on the left side of the frame, one finger ray on the right side of the frame, the distal free edge of the tissue at the top of the frame",
  "early regression of the interdigital tissue, the finger rays intact and firm, the tissue clean and orderly",
  PLATE+", "+CELLS+", "+APO, "tissue plane", "the shrinking cells within the interdigital band", "that cells between the fingers are removed on purpose",LI),
 (3,False,"isolated internal anatomy","whole-body","{p} a human embryo at six weeks of gestation curled inside the amniotic sac, the right upper limb bud ending in a paddle-shaped hand plate in the foreground",
  "the paddle-shaped hand plate catches the light in the foreground while the curled embryo rests calmly behind it",
  "the hand plate in the lower right of the frame, the head of the embryo in the upper left of the frame, the amniotic sac wall softly at the frame edges",
  "normal six-week embryo, smooth intact surfaces, limb bud at the hand plate stage with digital rays only faintly visible",
  "embryo skin smooth translucent rose-pink with a gentle sheen, "+PLATE+", amniotic sac wall as a thin pale pearl translucent layer", "limb axis", "the paddle-shaped hand plate", "the paddle shape of the embryonic hand at six weeks",LI),
 (4,False,"isolated internal anatomy","local/organ","{p} an embryonic hand plate shaped like a smooth paddle, palm facing the camera",
  "five darker digital rays clearly visible inside one continuous translucent plate with interdigital tissue filling every gap edge to edge",
  "the thumb ray on the left side of the frame, the little finger ray on the right side of the frame, the short limb stalk entering from the bottom edge",
  "hand plate stage before any notching, the outline a continuous smooth rounded rim",
  PLATE, "limb axis", "the digital rays inside the continuous plate", "that the fingers are already present but joined by one continuous tissue",LI),
 (5,False,"microscopic tissue and cellular anatomy","cellular/tissue","{p} the surface of an interdigital mesenchymal cell where a signalling protein binds its membrane receptor",
  "one golden-amber BMP protein docking precisely onto its receptor in the cell membrane, a second BMP protein drifting close above",
  "the cell membrane running horizontally across the lower third of the frame, the receptor at the center of the frame, neighbouring cells softly in the background",
  "signalling at the moment of binding, membrane smooth and intact, surrounding tissue calm",
  "cell membrane as a smooth pale rose bilayer surface with soft even sheen, "+REC+", "+BMP+", "+CELLS, "membrane plane", "the BMP protein bound to its receptor", "the chemical signal that instructs the interdigital cells to self destruct",LI),
 (6,False,"microscopic tissue and cellular anatomy","cellular/tissue","{p} a single interdigital cell undergoing apoptosis among healthy neighbouring cells",
  "the central cell shrinking and budding into rounded translucent membrane blebs while its neighbours remain plump and intact",
  "the apoptotic cell at the center of the frame, healthy cells surrounding it on every side, fine extracellular matrix fibres in between",
  "programmed cell death in progress, orderly and contained, clean tissue field",
  APO+", "+CELLS, "tissue plane", "the shrinking apoptotic cell and its blebs", "what apoptosis, programmed cell death, looks like",LI),
 (7,False,"microscopic tissue and cellular anatomy","cellular/tissue","{p} a macrophage engulfing the fragments of an apoptotic cell in the interdigital tissue",
  "the macrophage wrapping its pseudopods around rounded apoptotic bodies, two fragments already inside it, the field around it clean",
  "the macrophage on the left side of the frame, the apoptotic fragments on the right side of the frame, intact cells in the background",
  "clearance phase of apoptosis, fragments contained in smooth membranes, clean field",
  MAC+", apoptotic bodies as small smooth translucent pearl-pink spheres with condensed violet chromatin, "+CELLS, "tissue plane", "the macrophage engulfing the fragments", "how immune cells clean up the remains of apoptosis",LI),
 (8,False,"isolated internal anatomy","local/organ","{p} a fetal hand where the interdigital tissue has regressed and five separate fingers have emerged, palm facing the camera",
  "five slender separate fetal fingers with smooth rounded tips and fully open web spaces, the last trace of webbing only at the base of each web space",
  "the thumb on the left side of the frame, the little finger on the right side of the frame, the wrist entering from the bottom edge",
  "late regression complete, fingers separated distal to proximal, smooth intact skin",
  "fetal skin smooth translucent rose-pink with a gentle sheen and faint vessels beneath, "+HAND.split(',')[0].replace('small human infant hand','fetal hand')+" in miniature", "palm axis", "the newly separated fingers", "the end result of interdigital apoptosis: five separate fingers",LI),
 (9,True,"in situ regional anatomy","local/organ","{p} an infant hand with simple incomplete syndactyly, the middle and ring fingers joined by skin, palm facing the camera",
  "the middle and ring fingers joined by a smooth band of skin along their proximal half while the other fingers are spread and free",
  "the thumb on the left side of the frame, the little finger on the right side of the frame, the joined middle and ring fingers at the center of the frame",
  "simple incomplete syndactyly of the third web space, skin and soft tissue only, healthy calm skin, clean presentation",
  HAND+", the joining skin band the same soft pink-beige as the surrounding skin", "palm axis", "the skin bridge between the middle and ring fingers", "what syndactyly, fused fingers, looks like",LE),
 (10,True,"in situ regional anatomy","local/organ","{p} the back of an infant hand resting relaxed, showing the middle and ring fingers joined by skin",
  "the relaxed hand seen from the dorsal side with the middle and ring fingers lying together, joined by smooth skin along their proximal half, each finger with its own separate nail",
  "the thumb on the right side of the frame, the little finger on the left side of the frame, the wrist entering from the bottom edge",
  "simple incomplete syndactyly of the third web space seen dorsally, healthy calm skin",
  HAND+", dorsal knuckle creases soft and fine", "dorsal axis", "the joined middle and ring fingers", "how a single shared web space appears in about one in every two to three thousand births",LE),
 (11,False,"microscopic tissue and cellular anatomy","cellular/tissue","{p} the interdigital tissue of a duck embryo foot where Gremlin proteins bind and block the BMP signal",
  "lilac-violet Gremlin proteins clasped around golden-amber BMP proteins in the extracellular space, the interdigital cells around them plump, healthy and intact",
  "two bound Gremlin and BMP pairs in the center of the frame, healthy interdigital cells filling the background on every side",
  "signal blocked, every interdigital cell alive and intact, tissue calm and orderly",
  GREM+", "+BMP+", "+CELLS, "tissue plane", "the Gremlin protein clasping the BMP protein", "how ducks keep their webbing by blocking the death signal",LI),
 (12,True,"in situ regional anatomy","local/organ","{p} a duck foot paddling underwater just below the surface, the web fully spread",
  "the foot pushing back through clear cyan water with the web fully spread between the three toes, a soft wake of water curling off the web edge",
  "the leg entering from the top edge of the frame through the water surface, the spread web at the center of the frame, toes pointing to the lower right",
  "healthy adult duck foot mid-stroke, web taut and translucent with light passing through it",
  DUCK+", clear water with soft caustic light patterns", "leg axis", "the spread translucent web", "why ducks keep webbed feet to paddle through water",LE),
]
out={}
for n,ext,mode,scope,subj,inst,land,stage,mat,ax,focus,purp,light in S:
    for k in "ABC":
        cam,dof=cams[k]; cam=cam.format(ax=ax); dof=dof.format(focus=focus)
        head=(f"premium stylized clinical 3D medical educational CGI, polished educational CGI, {subj.format(p=plane[k])}; representation mode: {mode}; {scope} anatomical scope with {cam}. "
              f"Decisive frozen instant: {inst}. Essential landmarks: {land}. Clinical staging: {stage}. Materials and color: {mat}. Lighting: {light}. "
              f"Camera framing: centered vertical 9:16, {cam}, {dof}. Educational purpose: {purp}, atlas-accurate topology and proportions, calm medical-ASMR visual rhythm, non-graphic clinical presentation, text-free, high-end clinical look, ")
        out[f"{n}{k}"]=head+(TAIL_E if ext else TAIL_I)
json.dump(out,open("/tmp/claude-0/s/757227933155/scratchpad/mao/prompts.json","w"),ensure_ascii=False,indent=0)
w=[len(v.split()) for v in out.values()]; print(len(out),min(w),max(w)); print("—" in "".join(out.values()))
