"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from "firebase/auth";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { deleteObject, getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { firebaseServices } from "@/src/lib/firebase";
import type { ProjectCategory } from "@/src/lib/projects";

type UploadedProject = {
  id: string;
  title: string;
  category: ProjectCategory;
  image: string;
  imagePath: string;
};

const allowedCategories: ProjectCategory[] = [
  "Interiors",
  "Waterproofing",
  "Construction",
  "Renovation",
];

export default function GalleryAdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(!firebaseServices);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<ProjectCategory>("Interiors");
  const [image, setImage] = useState<File | null>(null);
  const [projects, setProjects] = useState<UploadedProject[]>([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const adminEmail = process.env.NEXT_PUBLIC_GALLERY_ADMIN_EMAIL?.trim().toLowerCase();
  const adminUser =
    user?.email && adminEmail && user.email.toLowerCase() === adminEmail
      ? user
      : null;

  useEffect(() => {
    if (!firebaseServices) {
      return;
    }
    return onAuthStateChanged(firebaseServices.auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
  }, []);

  useEffect(() => {
    if (!firebaseServices || !adminUser) return;
    return onSnapshot(
      collection(firebaseServices.db, "projects"),
      (snapshot) => {
        setProjects(snapshot.docs.map((projectDoc) => ({
          id: projectDoc.id,
          ...(projectDoc.data() as Omit<UploadedProject, "id">),
        })));
        setError("");
      },
      () => setError("Couldn't load the gallery. Check that your Firebase rules allow the admin account."),
    );
  }, [adminUser]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!firebaseServices) return;
    if (!adminEmail) {
      setError("Set NEXT_PUBLIC_GALLERY_ADMIN_EMAIL in your environment before signing in.");
      return;
    }
    setBusy(true);
    try {
      const credentials = await signInWithEmailAndPassword(firebaseServices.auth, email, password);
      if (credentials.user.email?.toLowerCase() !== adminEmail) {
        await signOut(firebaseServices.auth);
        setError("This account does not have access to manage the gallery.");
      }
    } catch {
      setError("Sign-in failed. Check your email and password, then try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleUpload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!firebaseServices || !image || !adminUser) return;
    if (image.size > 10 * 1024 * 1024) {
      setError("Choose an image smaller than 10 MB.");
      return;
    }
    if (!image.type.startsWith("image/")) {
      setError("Choose an image file, such as JPG, PNG or WebP.");
      return;
    }
    if (!title.trim()) {
      setError("Enter a project title.");
      return;
    }

    setBusy(true);
    const imagePath = `portfolio/${adminUser.uid}/${crypto.randomUUID()}-${image.name.replace(/[^\w.-]/g, "-")}`;
    const imageRef = ref(firebaseServices.storage, imagePath);
    let imageUploaded = false;
    try {
      await uploadBytes(imageRef, image, { contentType: image.type });
      imageUploaded = true;
      const imageUrl = await getDownloadURL(imageRef);
      await addDoc(collection(firebaseServices.db, "projects"), {
        title: title.trim(),
        category,
        image: imageUrl,
        imagePath,
        createdAt: serverTimestamp(),
      });
      setTitle("");
      setImage(null);
      const input = document.getElementById("project-image");
      if (input instanceof HTMLInputElement) input.value = "";
      setMessage("Your project is now in the public gallery.");
    } catch {
      if (imageUploaded) {
        try {
          await deleteObject(imageRef);
        } catch {
          setError("The upload could not be completed. The image may still be in storage; check Firebase before retrying.");
          setBusy(false);
          return;
        }
      }
      setError("The project couldn't be uploaded. Check your connection and Firebase rules, then try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(project: UploadedProject) {
    if (!firebaseServices || !window.confirm(`Remove "${project.title}" from the gallery?`)) return;
    setError("");
    setMessage("");
    try {
      await deleteDoc(doc(firebaseServices.db, "projects", project.id));
      await deleteObject(ref(firebaseServices.storage, project.imagePath));
      setMessage("Project removed from the gallery.");
    } catch {
      setError("Couldn't completely remove this project. Check its Firestore document and Storage file in Firebase.");
    }
  }

  async function handleLogout() {
    if (!firebaseServices) return;
    await signOut(firebaseServices.auth);
  }

  return (
    <section className="admin-page">
      <Link className="admin-back-link" href="/gallery">← Back to the gallery</Link>
      <span className="eyebrow">ASIAN IDWC · TEAM ACCESS</span>
      <h1>Manage your <em>gallery.</em></h1>
      <p className="admin-intro">Share the care behind every project. Add a photo and it will appear in the public gallery.</p>
      {!firebaseServices ? (
        <div className="admin-notice">
          <strong>One-time setup needed</strong>
          <p>Connect a Firebase project and add its credentials to <code>.env.local</code> to enable secure gallery uploads. The public gallery is ready to show the sample projects in the meantime.</p>
          <p>See <code>README.md</code> for the setup steps.</p>
        </div>
      ) : !authReady ? (
        <p className="admin-status">Checking sign-in…</p>
      ) : !adminUser ? (
        <form className="admin-form login-form" onSubmit={handleLogin}>
          <h2>Team sign in</h2>
          <label htmlFor="admin-email">Email address</label>
          <input autoComplete="username" id="admin-email" onChange={(event) => setEmail(event.target.value)} required type="email" value={email} />
          <label htmlFor="admin-password">Password</label>
          <input autoComplete="current-password" id="admin-password" onChange={(event) => setPassword(event.target.value)} required type="password" value={password} />
          {error && <p className="form-message form-error" role="alert">{error}</p>}
          <button className="button button-dark" disabled={busy} type="submit">{busy ? "Signing in…" : "Sign in"}</button>
        </form>
      ) : (
        <>
          <div className="admin-signed-in">
            <span>Signed in as <strong>{adminUser.email}</strong></span>
            <button className="text-link" onClick={handleLogout} type="button">Sign out</button>
          </div>
          <form className="admin-form upload-form" onSubmit={handleUpload}>
            <h2>Add a finished project</h2>
            <label htmlFor="project-title">Project title</label>
            <input id="project-title" maxLength={90} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. A calmer kind of living" required value={title} />
            <label htmlFor="project-category">Project category</label>
            <select id="project-category" onChange={(event) => setCategory(event.target.value as ProjectCategory)} value={category}>
              {allowedCategories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
            <label htmlFor="project-image">Project photo <span>(JPG, PNG or WebP · up to 10 MB)</span></label>
            <input accept="image/jpeg,image/png,image/webp,image/avif" id="project-image" onChange={(event) => setImage(event.target.files?.[0] ?? null)} required type="file" />
            {error && <p className="form-message form-error" role="alert">{error}</p>}
            {message && <p className="form-message form-success" role="status">{message}</p>}
            <button className="button button-dark" disabled={busy} type="submit">{busy ? "Uploading…" : "Upload to gallery"} <span aria-hidden="true">↗</span></button>
          </form>
          <div className="admin-projects">
            <h2>Published projects <span>{projects.length}</span></h2>
            {projects.length ? projects.map((project) => (
              <div className="admin-project-row" key={project.id}>
                <span>{project.title}<small>{project.category}</small></span>
                <button className="admin-delete" onClick={() => handleDelete(project)} type="button">Remove</button>
              </div>
            )) : <p>No uploaded projects yet.</p>}
          </div>
        </>
      )}
    </section>
  );
}
