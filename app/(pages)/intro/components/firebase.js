import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { collection, addDoc, addDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB1uzGRTW3vj8jw4U3QuHic7q3AT_OPeEQ",
  authDomain: "stackup-3c3a0.firebaseapp.com",
  projectId: "stackup-3c3a0",
  storageBucket: "stackup-3c3a0.firebasestorage.app",
  messagingSenderId: "905262077236",
  appId: "1:905262077236:web:b934a80251a3d341eb8161",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export asynk function addDiary(tile, content, mood ) {
    try {
        const docref = await addDoc(collection(db, "diaries"), {
    title: title,
      content: content,
      mood: mood,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    console.log("문서가 정상적으로 추가되었습니다. ID: ", docRef.id);
    return docRef.id;
  } catch (error) {
    console.error("Firestore 문서 추가 중에 오류가 발생했습니다.", error);
    throw error;
  }
}

export default app;