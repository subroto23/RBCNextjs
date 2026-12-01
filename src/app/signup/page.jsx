"use client";
import { useContext, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { sendEmailVerification } from "firebase/auth";
import { AuthContext } from "@/Components/AuthProvider/AuthProvider";
import { auth, dbStorage } from "@/Components/Config/FirebaseConfig";
import AuthShell, { Alert, Divider, GoogleButton, authError } from "@/Components/site/AuthShell";
import Icon from "@/Components/Icon/Icon";

const SignUp = () => {
  const { handleRegistationFireBase, handleUpdateUser, handleGLogin } = useContext(AuthContext);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState("");
  const router = useRouter();

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;
    const image = form.photo.files?.[0];
    if (!name) return setError("আপনার নাম লিখুন");
    if (password.length < 6) return setError("পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে");
    if (image && image.size > 5 * 1024 * 1024) return setError("ছবির সাইজ ৫ MB এর কম হতে হবে");

    setError("");
    setBusy(true);
    try {
      const { user } = await handleRegistationFireBase(email, password);
      let photoUrl = "";
      if (image) {
        try {
          const fileRef = ref(dbStorage, `${user.uid}.jpg`);
          await uploadBytes(fileRef, image);
          photoUrl = await getDownloadURL(fileRef);
        } catch {
          /* account works without a photo; it can be added from the profile later */
        }
      }
      await handleUpdateUser(name, photoUrl || null);
      await sendEmailVerification(auth.currentUser).catch(() => {});
      setDone(`অ্যাকাউন্ট তৈরি হয়েছে। যাচাইয়ের জন্য ${email} ঠিকানায় একটি ই-মেইল পাঠানো হয়েছে।`);
      setTimeout(() => router.push("/dashboard"), 2500);
    } catch (err) {
      setError(authError(err));
    } finally {
      setBusy(false);
    }
  };

  const google = async () => {
    setError("");
    try {
      await handleGLogin();
      router.push("/dashboard");
    } catch (err) {
      setError(authError(err));
    }
  };

  return (
    <AuthShell
      title="অ্যাকাউন্ট তৈরি করুন"
      subtitle="নতুন অ্যাকাউন্ট খুলতে নিচের তথ্যগুলো দিন"
      footer={
        <>
          ইতিমধ্যে অ্যাকাউন্ট আছে?{" "}
          <Link href="/login" className="font-semibold text-[rgb(var(--brand))] hover:underline">
            লগইন করুন
          </Link>
        </>
      }
    >
      <GoogleButton onClick={google} disabled={busy} />
      <Divider />
      <form onSubmit={submit} className="space-y-4" noValidate>
        <div className="flex items-center gap-4">
          <label className="relative grid h-16 w-16 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full border-2 border-dashed border-[rgb(var(--line))] text-muted hover:border-[rgb(var(--brand))]">
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="" className="h-full w-full object-cover" />
            ) : (
              <Icon name="upload" />
            )}
            <input name="photo" type="file" accept="image/*" className="sr-only" onChange={(e) => e.target.files?.[0] && setPreview(URL.createObjectURL(e.target.files[0]))} />
          </label>
          <div className="text-sm"><p className="font-semibold">প্রোফাইল ছবি</p><p className="text-muted">ঐচ্ছিক · JPG/PNG, সর্বোচ্চ ৫ MB</p></div>
        </div>
        <label className="field">
          <span className="field-label">পূর্ণ নাম</span>
          <input name="name" required autoComplete="name" className="input-rbc" placeholder="যেমন: সুব্রত দাস" />
        </label>
        <label className="field">
          <span className="field-label">ই-মেইল ঠিকানা</span>
          <input name="email" type="email" required autoComplete="email" className="input-rbc" placeholder="name@example.com" />
        </label>
        <label className="field">
          <span className="field-label">পাসওয়ার্ড</span>
          <input name="password" type="password" required minLength={6} autoComplete="new-password" className="input-rbc" placeholder="কমপক্ষে ৬ অক্ষর" />
        </label>
        <Alert>{error}</Alert>
        <Alert tone="success">{done}</Alert>
        <button type="submit" disabled={busy} className="btn-gredient">
          {busy ? "অ্যাকাউন্ট তৈরি হচ্ছে…" : "অ্যাকাউন্ট তৈরি করুন"}
        </button>
      </form>
    </AuthShell>
  );
};

export default SignUp;
