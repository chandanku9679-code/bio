// 1) Aapke Firebase project ki values (bhar di gayi hain)
export const firebaseConfig = {
  apiKey: "AIzaSyCDXcATxjIETvhvJ2wmSWaI1snnjTUGqQI",
  authDomain: "ckjnmh.firebaseapp.com",
  projectId: "ckjnmh",
  appId: "1:554499735791:web:8255345d8e0ce162a6db1a",
};

// 2) Pehla screen: username maangne wala
export const page = {
  title: "Hey! 👋",
  message: "Apna Instagram username yahan likhein aur aage badhein.",
};

// 3) Doosra screen: username bhejne ke baad yeh dikhega (jo chaho likho)
export const after = {
  eyebrow: "WELCOME! 👋",       // chota upar wala text
  title: "Let's Get Started",  // uske neeche bada text
  message: "Want to know about\nmy GF?", // bada bold sawaal (naye line ke liye \n likho)
  // Button/links aise jodo: { text: "Continue →", url: "https://..." }
  links: [
    { text: "Continue →", url: "#" },
  ],
};
