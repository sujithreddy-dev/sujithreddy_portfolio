import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

const messages = collection(db, "contactMessages");

export function sendContactMessage(fields) {
  return addDoc(messages, { ...fields, createdAt: serverTimestamp() });
}

export function subscribeToContactMessages(onMessages, onError) {
  return onSnapshot(query(messages, orderBy("createdAt", "desc")), (snapshot) => {
    onMessages(snapshot.docs.map((item) => {
      const { createdAt, ...fields } = item.data();
      return { ...fields, id: item.id, date: createdAt?.toDate().toLocaleString() };
    }));
  }, onError);
}

export function deleteContactMessage(id) {
  return deleteDoc(doc(messages, id));
}
