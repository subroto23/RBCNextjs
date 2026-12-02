"use client";

import { useMemo, useState, useRef, useEffect } from "react";

import Image from "@/Components/ui/SmartImage";

import Swal from "sweetalert2";

import {
  FaUser,
  FaUsers,
  FaMale,
  FaFemale,
  FaPhone,
  FaWhatsapp,
  FaFacebook,
  FaEnvelope,
  FaBriefcase,
  FaTint,
  FaIdCard,
  FaBirthdayCake,
  FaCross,
  FaImage,
  FaEdit,
  FaTrash,
  FaPlus,
  FaSave,
  FaChild,
  FaHeart,
  FaSearch,
  FaChevronDown,
  FaTimes,
} from "react-icons/fa";


import {
  useGetVillagePeopleQuery,
  useCreateVillagePersonMutation,
  useUpdateVillagePersonMutation,
  useDeleteVillagePersonMutation,
  useAddSpouseMutation,
  useAddChildMutation,
} from "@/redux/services/villagePeople/villagePeople";
import isAdmin from "@/middleware/isAdmin";

const defaultForm = {
  name: "",
  gender: "Male",
  fatherId: "",
  motherId: "",
  mobile: "",
  whatsapp: "",
  facebook: "",
  email: "",
  occupation: "",
  bloodGroup: "",
  nid: "",
  profileImage: "",
  dateOfBirth: "",
  dateOfDeath: "",
};

// ======================================================
// SEARCHABLE SELECT COMPONENT
// ======================================================

const SearchableSelect = ({
  options,
  value,
  onChange,
  placeholder,
  label,
  required = false,
  disabled = false,
  filterGender = null,
  excludeId = null,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const wrapperRef = useRef(null);

  // Filter options based on search term and gender
  const filteredOptions = useMemo(() => {
    let filtered = [...options];
    
    if (searchTerm) {
      filtered = filtered.filter(option =>
        option.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (filterGender) {
      filtered = filtered.filter(option => option.gender === filterGender);
    }
    
    if (excludeId) {
      filtered = filtered.filter(option => option._id !== excludeId);
    }
    
    return filtered;
  }, [options, searchTerm, filterGender, excludeId]);

  const selectedOption = options.find(opt => opt._id === value);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    onChange(option._id);
    setIsOpen(false);
    setSearchTerm("");
  };

  const handleClear = () => {
    onChange("");
    setSearchTerm("");
  };

  return (
    <div className="relative" ref={wrapperRef}>
      <label className="font-semibold mb-2 block">
        {label} {required && <span className="text-[rgb(var(--danger))]">*</span>}
      </label>
      
      <div
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={`w-full border rounded-2xl px-4 py-3 outline-none focus:border-[rgb(var(--brand))] bg-white cursor-pointer flex items-center justify-between ${
          disabled ? "bg-gray-100 cursor-not-allowed" : ""
        }`}
      >
        <span className={value ? "text-gray-900" : "text-gray-500"}>
          {selectedOption?.name || placeholder}
        </span>
        
        <div className="flex items-center gap-2">
          {value && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleClear();
              }}
              className="text-gray-500 hover:text-[rgb(var(--danger))]"
            >
              <FaTimes size={14} />
            </button>
          )}
          <FaChevronDown
            className={`transition-transform duration-200 text-gray-500 ${
              isOpen ? "rotate-180" : ""
            }`}
            size={14}
          />
        </div>
      </div>

      {isOpen && !disabled && (
        <div className="absolute z-50 w-full mt-2 bg-white border rounded-2xl shadow-xl max-h-80 overflow-hidden flex flex-col">
          <div className="p-3 border-b sticky top-0 bg-white">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={14} />
              <input
                type="text"
                placeholder="সার্চ করুন..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border rounded-xl outline-none focus:border-[rgb(var(--brand))] text-sm"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>
          
          <div className="overflow-y-auto max-h-64">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <div
                  key={option._id}
                  onClick={() => handleSelect(option)}
                  className={`px-4 py-3 hover:bg-[rgb(var(--brand)/0.06)] cursor-pointer transition-colors flex items-center justify-between ${
                    value === option._id ? "bg-[rgb(var(--brand)/0.06)] text-[rgb(var(--brand))]" : ""
                  }`}
                >
                  <div>
                    <p className="font-medium">{option.name}</p>
                    <p className="text-xs text-gray-500">{option.gender}</p>
                  </div>
                  {value === option._id && (
                    <div className="w-2 h-2 bg-[rgb(var(--brand-solid))] rounded-full"></div>
                  )}
                </div>
              ))
            ) : (
              <div className="px-4 py-8 text-center text-gray-500">
                কোন ডাটা পাওয়া যায়নি
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const VillagePeoples = () => {
  // ======================================================
  // RTK QUERY
  // ======================================================

  const { data, isLoading } = useGetVillagePeopleQuery();

  const [createVillagePerson, { isLoading: createLoading }] =
    useCreateVillagePersonMutation();

  const [updateVillagePerson, { isLoading: updateLoading }] =
    useUpdateVillagePersonMutation();

  const [deleteVillagePerson] = useDeleteVillagePersonMutation();

  const [addSpouse] = useAddSpouseMutation();

  const [addChild] = useAddChildMutation();

  // ======================================================
  // STATE
  // ======================================================

  const peoples = useMemo(() => data?.data || [], [data]);

  const [search, setSearch] = useState("");

  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState(defaultForm);

  const [spouseData, setSpouseData] = useState({
    personId: "",
    spouseId: "",
  });

  const [childData, setChildData] = useState({
    parentId: "",
    childId: "",
  });

  // ======================================================
  // FILTER
  // ======================================================

  const filteredPeople = useMemo(() => {
    return peoples.filter((person) =>
      person?.name?.toLowerCase()?.includes(search.toLowerCase()),
    );
  }, [search, peoples]);

  // ======================================================
  // HANDLE CHANGE
  // ======================================================

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ======================================================
  // SUBMIT
  // ======================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...formData,
      };

      if (!payload.fatherId) delete payload.fatherId;
      if (!payload.motherId) delete payload.motherId;
      if (!payload.dateOfDeath) payload.dateOfDeath = "";

      if (editId) {
        await updateVillagePerson({
          id: editId,
          data: payload,
        }).unwrap();

        Swal.fire({
          icon: "success",
          title: "তথ্য আপডেট হয়েছে",
          timer: 1500,
          showConfirmButton: false,
        });
      } else {
        await createVillagePerson(payload).unwrap();

        Swal.fire({
          icon: "success",
          title: "নতুন ব্যক্তি যুক্ত হয়েছে",
          timer: 1500,
          showConfirmButton: false,
        });
      }

      setEditId(null);
      setFormData(defaultForm);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: error?.data?.message || "কিছু সমস্যা হয়েছে",
      });
    }
  };

  // ======================================================
  // EDIT
  // ======================================================

  const handleEdit = (person) => {
    setEditId(person?._id);
    setFormData({
      name: person?.name || "",
      gender: person?.gender || "Male",
      fatherId: person?.fatherId || "",
      motherId: person?.motherId || "",
      mobile: person?.mobile || "",
      whatsapp: person?.whatsapp || "",
      facebook: person?.facebook || "",
      email: person?.email || "",
      occupation: person?.occupation || "",
      bloodGroup: person?.bloodGroup || "",
      nid: person?.nid || "",
      profileImage: person?.profileImage || "",
      dateOfBirth: person?.dateOfBirth || "",
      dateOfDeath: person?.dateOfDeath || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ======================================================
  // DELETE
  // ======================================================

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "আপনি কি নিশ্চিত?",
      text: "এই তথ্য ডিলেট হবে",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "হ্যাঁ",
      cancelButtonText: "না",
    });

    if (!confirm.isConfirmed) return;

    try {
      await deleteVillagePerson(id).unwrap();
      Swal.fire({
        icon: "success",
        title: "ডিলেট হয়েছে",
        timer: 1200,
        showConfirmButton: false,
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "সমস্যা হয়েছে",
      });
    }
  };

  // ======================================================
  // ADD SPOUSE
  // ======================================================

  const handleAddSpouse = async (e) => {
    e.preventDefault();

    if (!spouseData.personId || !spouseData.spouseId) {
      Swal.fire({
        icon: "warning",
        title: "দয়া করে ব্যক্তি এবং স্পাউস সিলেক্ট করুন",
      });
      return;
    }

    try {
      await addSpouse({
        id: spouseData.personId,
        spouseId: spouseData.spouseId,
      }).unwrap();

      Swal.fire({
        icon: "success",
        title: "Spouse যুক্ত হয়েছে",
        timer: 1200,
        showConfirmButton: false,
      });

      setSpouseData({
        personId: "",
        spouseId: "",
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "সমস্যা হয়েছে",
      });
    }
  };

  // ======================================================
  // ADD CHILD
  // ======================================================

  const handleAddChild = async (e) => {
    e.preventDefault();

    if (!childData.parentId || !childData.childId) {
      Swal.fire({
        icon: "warning",
        title: "দয়া করে প্যারেন্ট এবং চাইল্ড সিলেক্ট করুন",
      });
      return;
    }

    try {
      await addChild({
        id: childData.parentId,
        childId: childData.childId,
      }).unwrap();

      Swal.fire({
        icon: "success",
        title: "Child যুক্ত হয়েছে",
        timer: 1200,
        showConfirmButton: false,
      });

      setChildData({
        parentId: "",
        childId: "",
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "সমস্যা হয়েছে",
      });
    }
  };

  // ======================================================
  // FIND PERSON
  // ======================================================

  const getPersonName = (id) => {
    const person = peoples.find((p) => p?._id === id);
    return person?.name || "Unknown";
  };

  // Get selected person for spouse filtering
  const selectedPerson = useMemo(() => {
    return peoples.find(p => p._id === spouseData.personId);
  }, [peoples, spouseData.personId]);

  // ======================================================
  // UI
  // ======================================================

  return (
    <div className="page-shell">
      <div className="space-y-8">
        {/* ====================================================== */}
        {/* HEADER */}
        {/* ====================================================== */}

        <div className="bg-white rounded-3xl shadow-2xl border p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="bg-[rgb(var(--brand-solid))] text-white p-5 rounded-3xl">
                <FaUsers className="text-4xl" />
              </div>
              <div>
                <h1 className="page-title">
                  আমাদের গ্রামবাসী
                </h1>
                <p className="text-gray-500 mt-2">
                  পরিবার, সন্তান সহ সম্পূর্ণ তথ্য ম্যানেজ করুন
                </p>
              </div>
            </div>

            <div className="relative w-full md:w-[350px]">
              <FaSearch className="absolute left-4 top-4 text-gray-500" />
              <input
                type="text"
                placeholder="নাম দিয়ে সার্চ করুন"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border rounded-2xl pl-12 pr-4 py-3 outline-none focus:border-[rgb(var(--brand))] bg-gray-50"
              />
            </div>
          </div>
        </div>

        {/* ====================================================== */}
        {/* MAIN GRID */}
        {/* ====================================================== */}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 xl:h-[calc(150vh-180px)]">
          {/* ====================================================== */}
          {/* LEFT SIDE */}
          {/* ====================================================== */}

          <div className="xl:col-span-1 space-y-6 overflow-y-auto pr-2 custom-scrollbar">
            {/* ====================================================== */}
            {/* FORM */}
            {/* ====================================================== */}

            <div className="bg-white rounded-3xl shadow-2xl border p-5 md:p-7">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-[rgb(var(--brand-solid))] text-white p-4 rounded-2xl">
                  <FaPlus className="text-2xl" />
                </div>
                <div>
                  <h2 className="section-heading">
                    {editId ? "তথ্য আপডেট করুন" : "নতুন ব্যক্তি যোগ করুন"}
                  </h2>
                  <p className="text-gray-500 text-sm">সকল তথ্য যোগ করা যাবে</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* NAME */}
                <div>
                  <label className="font-semibold mb-2 block">
                    নাম <span className="text-[rgb(var(--danger))]">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border rounded-2xl px-4 py-3 outline-none focus:border-[rgb(var(--brand))]"
                  />
                </div>

                {/* GENDER */}
                <div>
                  <label className="font-semibold mb-2 block">
                    Gender <span className="text-[rgb(var(--danger))]">*</span>
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full border rounded-2xl px-4 py-3 outline-none focus:border-[rgb(var(--brand))]"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                {/* FATHER - Searchable Select */}
                <SearchableSelect
                  options={peoples}
                  value={formData.fatherId}
                  onChange={(val) => setFormData({ ...formData, fatherId: val })}
                  placeholder="পিতা নির্বাচন করুন"
                  label="পিতা"
                  filterGender="Male"
                />

                {/* MOTHER - Searchable Select */}
                <SearchableSelect
                  options={peoples}
                  value={formData.motherId}
                  onChange={(val) => setFormData({ ...formData, motherId: val })}
                  placeholder="মাতা নির্বাচন করুন"
                  label="মাতা"
                  filterGender="Female"
                />

                {/* MOBILE */}
                <InputField
                  icon={<FaPhone />}
                  label="মোবাইল"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                />

                {/* WHATSAPP */}
                <InputField
                  icon={<FaWhatsapp />}
                  label="হোয়াটসঅ্যাপ"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                />

                {/* FACEBOOK */}
                <InputField
                  icon={<FaFacebook />}
                  label="ফেসবুক"
                  name="facebook"
                  value={formData.facebook}
                  onChange={handleChange}
                />

                {/* EMAIL */}
                <InputField
                  icon={<FaEnvelope />}
                  label="ইমেইল"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />

                {/* OCCUPATION */}
                <InputField
                  icon={<FaBriefcase />}
                  label="পেশা"
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                />

                {/* BLOOD */}
                <InputField
                  icon={<FaTint />}
                  label="ব্লাড গ্রুপ"
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleChange}
                />

                {/* NID */}
                <InputField
                  icon={<FaIdCard />}
                  label="এনআইডি"
                  name="nid"
                  value={formData.nid}
                  onChange={handleChange}
                />

                {/* IMAGE */}
                <InputField
                  icon={<FaImage />}
                  label="প্রোফাইল ছবির লিংক"
                  name="profileImage"
                  value={formData.profileImage}
                  onChange={handleChange}
                />

                {/* DOB */}
                <div>
                  <label className="font-semibold mb-2 block">জন্ম তারিখ</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    className="w-full border rounded-2xl px-4 py-3 outline-none focus:border-[rgb(var(--brand))]"
                  />
                </div>

                {/* DOD */}
                <div>
                  <label className="font-semibold mb-2 block">মৃত্যু তারিখ</label>
                  <input
                    type="date"
                    name="dateOfDeath"
                    value={formData.dateOfDeath}
                    onChange={handleChange}
                    className="w-full border rounded-2xl px-4 py-3 outline-none focus:border-[rgb(var(--brand))]"
                  />
                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  disabled={createLoading || updateLoading}
                  className="w-full bg-gradient-to-r from-[#2a2185] to-[#5a3fd6] text-white py-4 rounded-2xl font-bold text-lg hover:scale-[1.01] duration-300 flex items-center justify-center gap-3"
                >
                  <FaSave />
                  {editId ? "আপডেট করুন" : "সংরক্ষণ করুন"}
                </button>
              </form>
            </div>

            {/* ====================================================== */}
            {/* SPOUSE */}
            {/* ====================================================== */}

            <div className="bg-white rounded-3xl shadow-2xl border p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="bg-pink-600 text-white p-4 rounded-2xl">
                  <FaHeart />
                </div>
                <h2 className="section-heading">স্পাউস যুক্ত করুন</h2>
              </div>

              <form onSubmit={handleAddSpouse} className="space-y-4">
                <SearchableSelect
                  options={peoples}
                  value={spouseData.personId}
                  onChange={(val) => setSpouseData({ personId: val, spouseId: "" })}
                  placeholder="ব্যক্তি নির্বাচন করুন"
                  label="ব্যক্তি"
                />

                <SearchableSelect
                  options={peoples}
                  value={spouseData.spouseId}
                  onChange={(val) => setSpouseData({ ...spouseData, spouseId: val })}
                  placeholder="স্পাউস নির্বাচন করুন"
                  label="স্পাউস"
                  disabled={!spouseData.personId}
                  filterGender={selectedPerson?.gender === "Male" ? "Female" : "Male"}
                  excludeId={spouseData.personId}
                />

                <button className="w-full bg-pink-600 text-white py-3 rounded-2xl font-bold hover:bg-pink-700 transition-colors">
                  স্পাউস যুক্ত করুন
                </button>
              </form>
            </div>

            {/* ====================================================== */}
            {/* CHILD */}
            {/* ====================================================== */}

            <div className="bg-white rounded-3xl shadow-2xl border p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="bg-[#15803d] text-white p-4 rounded-2xl">
                  <FaChild />
                </div>
                <h2 className="section-heading">সন্তান যুক্ত করুন</h2>
              </div>

              <form onSubmit={handleAddChild} className="space-y-4">
                <SearchableSelect
                  options={peoples}
                  value={childData.parentId}
                  onChange={(val) => setChildData({ ...childData, parentId: val })}
                  placeholder="প্যারেন্ট নির্বাচন করুন"
                  label="প্যারেন্ট"
                />

                <SearchableSelect
                  options={peoples}
                  value={childData.childId}
                  onChange={(val) => setChildData({ ...childData, childId: val })}
                  placeholder="সন্তান নির্বাচন করুন"
                  label="সন্তান"
                  excludeId={childData.parentId}
                />

                <button className="w-full bg-[#15803d] text-white py-3 rounded-2xl font-bold hover:bg-[#166534] transition-colors">
                  সন্তান যুক্ত করুন
                </button>
              </form>
            </div>
          </div>

          {/* ====================================================== */}
          {/* RIGHT SIDE */}
          {/* ====================================================== */}
          <div className="xl:col-span-2 overflow-y-auto pr-2 custom-scrollbar">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredPeople?.map((person) => (
                <div
                  key={person._id}
                  className="bg-white rounded-3xl shadow-xl border overflow-hidden hover:shadow-2xl transition-shadow duration-300"
                >
                  {/* TOP */}
                  <div className="bg-gradient-to-r from-[#2a2185] to-[#5a3fd6] p-6 text-white">
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 rounded-full overflow-hidden bg-white">
                        {person?.profileImage ? (
                          <Image
                            src={person.profileImage}
                            alt={person.name}
                            width={100}
                            height={100}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[rgb(var(--brand))] text-4xl">
                            <FaUser />
                          </div>
                        )}
                      </div>
                      <div>
                        <h2 className="card-title">{person.name}</h2>
                        <div className="flex items-center gap-2 mt-2">
                          {person.gender === "Male" ? <FaMale /> : <FaFemale />}
                          <span>{person.gender}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* BODY */}
                  <div className="p-5 space-y-3">
                    <Info
                      label="পিতা"
                      value={getPersonName(person?.fatherId)}
                    />
                    <Info
                      label="মাতা"
                      value={getPersonName(person?.motherId)}
                    />
                    <Info label="মোবাইল" value={person?.mobile} />
                    <Info label="হোয়াটসঅ্যাপ" value={person?.whatsapp} />
                    <Info label="পেশা" value={person?.occupation} />
                    <Info label="ব্লাড গ্রুপ" value={person?.bloodGroup} />
                    <Info label="জন্ম তারিখ" value={person?.dateOfBirth} />

                    {/* SPOUSES */}
                    <div>
                      <p className="font-semibold mb-2">স্পাউস</p>
                      <div className="flex flex-wrap gap-2">
                        {person?.spouseIds?.length > 0 ? (
                          person.spouseIds.map((spouse) => (
                            <span
                              key={spouse}
                              className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm font-semibold"
                            >
                              {getPersonName(spouse)}
                            </span>
                          ))
                        ) : (
                          <span className="text-gray-500">কোন স্পাউস নেই</span>
                        )}
                      </div>
                    </div>

                    {/* CHILDREN */}
                    <div>
                      <p className="font-semibold mb-2">সন্তান</p>
                      <div className="flex flex-wrap gap-2">
                        {person?.childrenIds?.length > 0 ? (
                          person.childrenIds.map((child) => (
                            <span
                              key={child}
                              className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold"
                            >
                              {getPersonName(child)}
                            </span>
                          ))
                        ) : (
                          <span className="text-gray-500">কোন সন্তান নেই</span>
                        )}
                      </div>
                    </div>

                    {/* ACTION */}
                    <div className="grid grid-cols-2 gap-3 pt-4">
                      <button
                        onClick={() => handleEdit(person)}
                        className="bg-[rgb(var(--brand-solid))] text-white py-3 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-[rgb(var(--brand)/0.9)] transition-colors"
                      >
                        <FaEdit />
                        এডিট
                      </button>
                      <button
                        onClick={() => handleDelete(person._id)}
                        className="bg-red-600 text-white py-3 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-700 transition-colors"
                      >
                        <FaTrash />
                        ডিলেট
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* LOADING */}
            {isLoading && (
              <div className="text-center font-bold text-xl py-10">
                লোড হচ্ছে...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ======================================================
// INFO
// ======================================================

const Info = ({ label, value }) => {
  return (
    <div className="flex items-start justify-between gap-4 border-b pb-2">
      <p className="font-semibold text-gray-500">{label}</p>
      <p className="font-bold text-right break-all">{value || "N/A"}</p>
    </div>
  );
};

// ======================================================
// INPUT FIELD
// ======================================================

const InputField = ({ icon, label, name, value, onChange }) => {
  return (
    <div>
      <label className="font-semibold mb-2 block">{label}</label>
      <div className="relative">
        <div className="absolute left-4 top-4 text-gray-500">{icon}</div>
        <input
          type="text"
          name={name}
          value={value}
          onChange={onChange}
          className="w-full border rounded-2xl pl-12 pr-4 py-3 outline-none focus:border-[rgb(var(--brand))]"
        />
      </div>
    </div>
  );
};

// Personal data (phone, NID, blood group): admins only, as in the menu.
export default isAdmin(VillagePeoples);