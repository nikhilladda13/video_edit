// IPL 2027 squads after the auction (16 Dec 2026). Names, captain, overseas and traded marks,
// slots and purse left typed from the CricTracker squad graphics the user shared (photos: official IPL headshots).
// Marks: C = captain, O = overseas, T = traded in.
export type Team = {
  id: string; name: string; short: string; logo: string;
  bg: [string, string]; accent: string; ink: string;
  slots: string; slotsLabel: string; purse: string;
  players: string[];
};

const T = (id: string, name: string, short: string, logo: string, bg: [string, string], accent: string, ink: string,
  slots: string, slotsLabel: string, purse: string, players: string) =>
  ({ id, name, short, logo, bg, accent, ink, slots, slotsLabel, purse, players: players.trim().split("\n").map((s) => s.trim()) }) as Team;

export const TEAMS: Team[] = [
  T("dc", "Delhi Capitals", "DC", "logos/dc.svg", ["#0B1E4D", "#17449B"], "#EF1B23", "#fff", "25/25", "SLOTS FILLED", "₹2.70 CR", `
    KL Rahul|C
    Prithvi Shaw
    Tristan Stubbs|O
    David Miller|O
    Rishabh Pant|T
    Sameer Rizvi
    Ashutosh Sharma
    Axar Patel
    Madhav Tiwari
    Tripurana Vijay
    Vipraj Nigam
    Kyle Jamieson|O
    Lungi Ngidi|O
    Mukesh Kumar
    Auqib Nabi
    Zeeshan Ansari|T
    Sonny Baker|O
    Paul Walter|O
    Mahli Beardman|O
    Sukhdeep Bajwa
    Jaydev Unadkat
    Aryaman Singh
    Sahil Parakh
    Ashwin Hebbar
    Vivek Shelar`),
  T("lsg", "Lucknow Super Giants", "LSG", "logos/lsg.svg", ["#3A0712", "#A1162B"], "#E8C27A", "#fff", "25/25", "SLOTS FILLED", "₹16.80 CR", `
    Aiden Markram|O
    Nicholas Pooran|O
    Akshat Raghuwanshi
    Sam Curran|OT
    Josh Inglis|O
    Abdul Samad
    Akash Singh
    Arjun Tendulkar
    Ayush Badoni
    Digvesh Rathi
    Kuldeep Yadav|T
    Mayank Yadav
    Mohsin Khan
    Shahbaz Ahmed
    Arshin Kulkarni
    Mukul Choudhary
    Prince Yadav
    Siddharth Joon
    Uday Saharan
    Deepak Chahar
    Spencer Johnson|O
    Dushmantha Chameera|O
    Raj Limbani
    Emanjot Chahal
    Rohan Rana`),
  T("pbks", "Punjab Kings", "PBKS", "logos/pbks.svg", ["#5A0A0E", "#D71920"], "#DCDDDF", "#fff", "25/25", "SLOTS FILLED", "₹11.95 CR", `
    Shreyas Iyer|C
    Priyansh Arya
    Prabhsimran Singh
    Shashank Singh
    Musheer Khan
    Vishnu Vinod
    Cooper Connolly|O
    Marcus Stoinis|O
    Azmatullah Omarzai|O
    Gurnoor Brar|T
    Xavier Bartlett|O
    Ben Dwarshuis|O
    Yash Thakur
    Vyshak Vijaykumar
    Yuzvendra Chahal
    Harpreet Brar
    Harnoor Singh
    Hardik Pandya|T
    Trent Boult|O
    Akash Deep
    Richard Gleeson|O
    Nikhil Chaudhary|O
    Tejasvi Dahiya
    Kartik Chadha
    Aman Khan`),
  T("gt", "Gujarat Titans", "GT", "logos/gt.svg", ["#0B1222", "#1B2B4B"], "#D4B26A", "#fff", "25/25", "SLOTS FILLED", "₹5.25 CR", `
    Shubman Gill|C
    Sai Sudharsan
    Jos Buttler|O
    Tom Banton|O
    Glenn Phillips|O
    Anuj Rawat
    Kumar Kushagra
    Rahul Tewatia
    Washington Sundar
    Jason Holder|O
    Jayant Yadav
    Nishant Sindhu
    Arshad Khan
    Rashid Khan|O
    R Sai Kishore
    Manav Suthar
    Kagiso Rabada|O
    Mohammed Siraj
    Prasidh Krishna
    Harshal Patel|T
    Suryansh Shedge|T
    Ashok Sharma
    Anrich Nortje|O
    Kounain Quraishi
    Yash Rathod`),
  T("srh", "Sunrisers Hyderabad", "SRH", "logos/srh.svg", ["#1A0A02", "#C2410C"], "#FFB347", "#fff", "25/25", "SLOTS FILLED", "₹10.60 CR", `
    Pat Cummins|CO
    Abhishek Sharma
    Ishan Kishan
    Heinrich Klaasen|O
    Aniket Verma
    Smaran Ravichandran
    Salil Arora
    Nitish Kumar Reddy
    Harsh Dubey
    Shivang Kumar
    Krains Fuletra
    Brydon Carse|O
    Eshan Malinga|O
    Nathan Ellis|OT
    Khaleel Ahmed|T
    T Natarajan|T
    Praful Hinge
    Sakib Hussain
    Bailapudi Yeswanth
    Shai Hope|O
    Ravi Singh
    Abishek Porel
    Shimron Hetmyer|O
    Rachin Ravindra|O
    Abhilash Shetty`),
  T("rr", "Rajasthan Royals", "RR", "logos/rr.svg", ["#3D0628", "#C2187A"], "#7EA6FF", "#fff", "25/25", "SLOTS FILLED", "₹1.35 CR", `
    Yashasvi Jaiswal
    Vaibhav Sooryavanshi
    Riyan Parag|C
    Dhruv Jurel
    Lhuan-dre Pretorius|O
    Aman Rao Perala
    Donovan Ferreira|O
    Shubham Dubey
    Dasun Shanaka|O
    Ravindra Jadeja
    Yash Raj Punja
    Jofra Archer|O
    Mohd. Shami|T
    Nandre Burger|O
    Ravi Bishnoi
    Manimaran Siddharth|T
    Brijesh Sharma
    Sandeep Sharma
    Sushant Mishra
    Nahid Rana|O
    James Coles|O
    Vikalp Tiwari
    Pukhraj Mann
    Kodimela Himateja
    JJ Basson|O`),
  T("rcb", "Royal Challengers Bengaluru", "RCB", "logos/rcb.svg", ["#1A0406", "#9E0F16"], "#E5C07B", "#fff", "25/25", "SLOTS FILLED", "₹9.65 CR", `
    Rajat Patidar|C
    Virat Kohli
    Phil Salt|O
    Devdutt Padikkal
    Jitesh Sharma
    Tim David|O
    Krunal Pandya
    Romario Shepherd|O
    Josh Hazlewood|O
    Bhuvneshwar Kumar
    Suyash Sharma
    Abhinandan Singh
    Rasikh Salam
    Venkatesh Iyer
    Jacob Duffy|O
    Jordan Cox|O
    Vicky Ostwal
    Kanishk Chouhan
    Yash Dayal
    Nuwan Thushara|O
    Tom Curran|O
    Shahrukh Khan
    Pratyush Kumar
    Badal Rawat
    Manvanth Kumar`),
  T("kkr", "Kolkata Knight Riders", "KKR", "logos/kkr.svg", ["#16082B", "#3A225D"], "#F2C94C", "#fff", "25/25", "SLOTS FILLED", "₹10.25 CR", `
    Rinku Singh
    Finn Allen|O
    Tim Seifert|O
    Angkrish Raghuvanshi
    Manish Pandey
    Rovman Powell|O
    Cameron Green|O
    Sunil Narine|O
    Ramandeep Singh
    Anukul Roy
    Sarthak Ranjan
    Harshit Rana
    Varun Chakaravarthy
    Vaibhav Arora
    Kartik Tyagi
    Prashant Solanki
    Saurabh Dubey
    Ben Stokes|O
    Dan Lawrence|O
    Nehal Wadhera
    Shamar Joseph|O
    Rahul Tripathi
    Sairaj Patil
    Onkar Tarmale
    Yudhvir Singh`),
  T("csk", "Chennai Super Kings", "CSK", "logos/csk.svg", ["#06204A", "#0A4DA2"], "#FDB913", "#fff", "25/25", "SLOTS FILLED", "₹19.35 CR", `
    Ruturaj Gaikwad|C
    Sanju Samson
    Ayush Mhatre
    Dewald Brevis|O
    Sarfaraz Khan
    Urvil Patel
    Kartik Sharma
    Shivam Dube
    Jamie Overton|O
    Jack Edwards|OT
    Akeal Hosein|O
    Anshul Kamboj
    Ramakrishna Ghosh
    Shreyas Gopal
    Noor Ahmad|O
    Rahul Chahar
    Mukesh Choudhary
    Gurjapneet Singh
    Tushar Deshpande
    Avesh Khan
    Nitish Rana
    Nathan Smith|O
    Samant Jakhar
    Daksh Kamra
    Prashant Veer`),
  T("mi", "Mumbai Indians", "MI", "logos/mi.svg", ["#031A3D", "#004BA0"], "#D1AB3E", "#fff", "1/25", "SLOT LEFT", "₹0.15 CR", `
    Rohit Sharma|C
    Suryakumar Yadav
    Jasprit Bumrah
    Tilak Varma
    Naman Dhir
    Ryan Rickelton|O
    Sherfane Rutherford|O
    Quinton de Kock|O
    Corbin Bosch|O
    Will Jacks|O
    Shardul Thakur
    Raj Bawa
    Mitchell Santner|O
    Matheesha Pathirana|O
    Ashwani Kumar
    Raghu Sharma
    Arshdeep Singh|T
    Krish Bhagat
    SDNV Prasad
    Jhathavedh Subramanyan
    Rahul Kumar
    Kartik Yadav
    Navpreet Singh
    Divyansh Joshi`),
];
