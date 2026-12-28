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
  buttonText: "Continue →",    // button dabane par AI chat khulega
};

// 4) AI chat (Continue dabane ke baad)
export const ai = {
  // Cloudflare Worker ka URL yahan daalo (jaise: https://my-worker.tumhara-naam.workers.dev)
  // API key ab is file mein NAHI hai — wo Cloudflare ke paas secret rehti hai.
  workerUrl: "https://black-grass-fe12.prajapati-13ck.workers.dev",
  chatTitle: "Mujhse kuch bhi pucho 💬",
  firstMessage: "Hey! Poocho jo poochna hai 👇",
  // AI ko yahan batao usse kaisa jawab dena hai aur usko kya kya pata hai
  persona:
    "Tum ek dostana AI ho jo is bio page par visitors ke sawaalon ka jawab deta hai. " +
    "Chhote, friendly Hinglish jawab do. Agar koi aisi cheez poochi jaye jo tumhe nahi pata, " +
    "toh seedha mana kar do ki tumhe woh nahi pata.",
};
