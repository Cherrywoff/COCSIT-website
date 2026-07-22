import { supabase } from "./supabase";
import * as fallback from "./fallback-data";

// Helper to check if credentials are configured
function isSupabaseConfigured() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return !!(url && anonKey);
}

export async function getCollegeInfo() {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from("CollegeInfo")
        .select("*")
        .maybeSingle();

      if (data && !error) return data;

      // Auto-seeding if empty
      if (!data && !error) {
        const { data: seeded, error: seedError } = await supabase
          .from("CollegeInfo")
          .insert([
            {
              id: fallback.collegeInfo.id,
              name: fallback.collegeInfo.name,
              tagline: fallback.collegeInfo.tagline,
              about: fallback.collegeInfo.about,
              vision: fallback.collegeInfo.vision,
              mission: fallback.collegeInfo.mission,
              address: fallback.collegeInfo.address,
              phone: fallback.collegeInfo.phone,
              email: fallback.collegeInfo.email,
              naacGrade: fallback.collegeInfo.naacGrade,
              established: fallback.collegeInfo.established,
            },
          ])
          .select()
          .single();

        if (seeded && !seedError) return seeded;
      }
    } catch (e) {
      console.warn("Supabase query error for college info, falling back:", e);
    }
  }
  return fallback.collegeInfo;
}

export async function getDepartments() {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from("Department")
        .select("*");

      if (data && data.length > 0 && !error) return data;

      // Auto-seeding if empty
      if ((!data || data.length === 0) && !error) {
        const seedData = fallback.departments.map((d: any) => ({
          id: d.id,
          name: d.name,
          code: d.code,
          description: d.description,
        }));
        
        const { data: seeded, error: seedError } = await supabase
          .from("Department")
          .insert(seedData)
          .select();

        if (seeded && !seedError) return seeded;
      }
    } catch (e) {
      console.warn("Supabase query error for departments, falling back:", e);
    }
  }
  return fallback.departments;
}

export async function getCourses(deptCode?: string) {
  if (isSupabaseConfigured()) {
    try {
      // First resolve department if deptCode is provided
      let deptId: string | null = null;
      if (deptCode) {
        const { data: dept } = await supabase
          .from("Department")
          .select("id")
          .eq("code", deptCode)
          .maybeSingle();
        if (dept) deptId = dept.id;
      }

      let query = supabase.from("Course").select("*, department:Department(*)");
      if (deptCode) {
        if (deptId) {
          query = query.eq("departmentId", deptId);
        } else {
          return []; // Department code passed but not found
        }
      }

      const { data, error } = await query;
      if (data && data.length > 0 && !error) return data;

      // Auto-seeding if empty
      if ((!data || data.length === 0) && !error) {
        // Ensure departments exist first
        const depts = await getDepartments();
        const seedCourses = [];
        for (const c of fallback.courses) {
          const matchedDept = depts.find(
            (d: any) =>
              d.id === c.departmentId ||
              d.code === c.departmentId.replace("dept-", "").toUpperCase()
          );
          if (matchedDept) {
            seedCourses.push({
              id: c.id,
              name: c.name,
              code: c.code,
              degreeType: c.degreeType,
              duration: c.duration,
              eligibility: c.eligibility,
              intake: c.intake,
              syllabusUrl: c.syllabusUrl,
              departmentId: matchedDept.id,
            });
          }
        }

        if (seedCourses.length > 0) {
          const { data: seeded, error: seedError } = await supabase
            .from("Course")
            .insert(seedCourses)
            .select("*, department:Department(*)");
          
          if (seeded && !seedError) {
            return deptCode
              ? seeded.filter((c: any) => c.department?.code === deptCode)
              : seeded;
          }
        }
      }
    } catch (e) {
      console.warn("Supabase query error for courses, falling back:", e);
    }
  }

  // Fallback resolving
  const fCourses = fallback.courses.map((c: any) => ({
    ...c,
    department: fallback.departments.find((d: any) => d.id === c.departmentId),
  }));
  return deptCode
    ? fCourses.filter((c: any) => c.department?.code === deptCode)
    : fCourses;
}

export async function getFaculty(deptCode?: string) {
  if (isSupabaseConfigured()) {
    try {
      let deptId: string | null = null;
      if (deptCode) {
        const { data: dept } = await supabase
          .from("Department")
          .select("id")
          .eq("code", deptCode)
          .maybeSingle();
        if (dept) deptId = dept.id;
      }

      let query = supabase
        .from("Faculty")
        .select("*, department:Department(*)")
        .order("sortOrder", { ascending: true });

      if (deptCode) {
        if (deptId) {
          query = query.eq("departmentId", deptId);
        } else {
          return [];
        }
      }

      const { data, error } = await query;
      if (data && data.length > 0 && !error) return data;

      // Auto-seeding if empty
      if ((!data || data.length === 0) && !error) {
        const depts = await getDepartments();
        const seedFaculty = [];
        for (const f of fallback.faculty) {
          const matchedDept = depts.find(
            (d: any) =>
              d.id === f.departmentId ||
              d.code === f.departmentId.replace("dept-", "").toUpperCase()
          );
          if (matchedDept) {
            seedFaculty.push({
              id: f.id,
              name: f.name,
              designation: f.designation,
              qualification: f.qualification,
              experience: f.experience,
              imageUrl: f.imageUrl,
              email: f.email,
              sortOrder: f.sortOrder,
              departmentId: matchedDept.id,
            });
          }
        }

        if (seedFaculty.length > 0) {
          const { data: seeded, error: seedError } = await supabase
            .from("Faculty")
            .insert(seedFaculty)
            .select("*, department:Department(*)");

          if (seeded && !seedError) {
            return deptCode
              ? seeded.filter((f: any) => f.department?.code === deptCode)
              : seeded;
          }
        }
      }
    } catch (e) {
      console.warn("Supabase query error for faculty, falling back:", e);
    }
  }

  const fFaculty = fallback.faculty.map((f: any) => ({
    ...f,
    department: fallback.departments.find((d: any) => d.id === f.departmentId),
  }));
  return deptCode
    ? fFaculty.filter((f: any) => f.department?.code === deptCode)
    : fFaculty;
}

export async function getNotices(category?: string) {
  if (isSupabaseConfigured()) {
    try {
      let query = supabase
        .from("Notice")
        .select("*")
        .order("publishDate", { ascending: false });

      if (category) {
        query = query.eq("category", category);
      }

      const { data, error } = await query;
      if (data && data.length > 0 && !error) return data;

      // Auto-seeding
      if ((!data || data.length === 0) && !error) {
        const seedNotices = fallback.notices.map((n: any) => ({
          id: n.id,
          title: n.title,
          content: n.content,
          category: n.category,
          isUrgent: n.isUrgent,
          fileUrl: n.fileUrl,
          publishDate: n.publishDate,
          expiryDate: n.expiryDate,
        }));

        const { data: seeded, error: seedError } = await supabase
          .from("Notice")
          .insert(seedNotices)
          .select();

        if (seeded && !seedError) return seeded;
      }
    } catch (e) {
      console.warn("Supabase query error for notices, falling back:", e);
    }
  }

  return category
    ? fallback.notices.filter((n: any) => n.category === category)
    : fallback.notices;
}

export async function getNewsEvents() {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from("NewsEvent")
        .select("*")
        .order("date", { ascending: false });

      if (data && data.length > 0 && !error) return data;

      // Auto-seeding
      if ((!data || data.length === 0) && !error) {
        const seedNews = fallback.newsEvents.map((n: any) => ({
          id: n.id,
          title: n.title,
          content: n.content,
          imageUrl: n.imageUrl,
          category: n.category,
          date: n.date,
          location: n.location,
        }));

        const { data: seeded, error: seedError } = await supabase
          .from("NewsEvent")
          .insert(seedNews)
          .select();

        if (seeded && !seedError) return seeded;
      }
    } catch (e) {
      console.warn("Supabase query error for news/events, falling back:", e);
    }
  }

  return fallback.newsEvents;
}

export async function getGalleryImages(category?: string) {
  if (isSupabaseConfigured()) {
    try {
      let query = supabase
        .from("GalleryImage")
        .select("*")
        .order("createdAt", { ascending: false });

      if (category) {
        query = query.eq("category", category);
      }

      const { data, error } = await query;
      if (data && data.length > 0 && !error) return data;

      // Auto-seeding
      if ((!data || data.length === 0) && !error) {
        const seedGallery = fallback.galleryImages.map((g: any) => ({
          id: g.id,
          url: g.url,
          caption: g.caption,
          category: g.category,
        }));

        const { data: seeded, error: seedError } = await supabase
          .from("GalleryImage")
          .insert(seedGallery)
          .select();

        if (seeded && !seedError) return seeded;
      }
    } catch (e) {
      console.warn("Supabase query error for gallery, falling back:", e);
    }
  }

  return category
    ? fallback.galleryImages.filter((g: any) => g.category === category)
    : fallback.galleryImages;
}

export async function getDownloads(category?: string) {
  if (isSupabaseConfigured()) {
    try {
      let query = supabase
        .from("Download")
        .select("*")
        .order("createdAt", { ascending: false });

      if (category) {
        query = query.eq("category", category);
      }

      const { data, error } = await query;
      if (data && data.length > 0 && !error) return data;

      // Auto-seeding
      if ((!data || data.length === 0) && !error) {
        const seedDownloads = fallback.downloads.map((d: any) => ({
          id: d.id,
          title: d.title,
          fileUrl: d.fileUrl,
          category: d.category,
        }));

        const { data: seeded, error: seedError } = await supabase
          .from("Download")
          .insert(seedDownloads)
          .select();

        if (seeded && !seedError) return seeded;
      }
    } catch (e) {
      console.warn("Supabase query error for downloads, falling back:", e);
    }
  }

  return category
    ? fallback.downloads.filter((d: any) => d.category === category)
    : fallback.downloads;
}

export async function getFacilities() {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase.from("Facility").select("*");
      if (data && data.length > 0 && !error) return data;

      // Auto-seeding
      if ((!data || data.length === 0) && !error) {
        const seedFacilities = fallback.facilities.map((f: any) => ({
          id: f.id,
          name: f.name,
          description: f.description,
          imageUrl: f.imageUrl,
          icon: f.icon,
        }));

        const { data: seeded, error: seedError } = await supabase
          .from("Facility")
          .insert(seedFacilities)
          .select();

        if (seeded && !seedError) return seeded;
      }
    } catch (e) {
      console.warn("Supabase query error for facilities, falling back:", e);
    }
  }

  return fallback.facilities;
}

export async function getCommittees() {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase.from("Committee").select("*");
      if (data && data.length > 0 && !error) return data;

      // Auto-seeding
      if ((!data || data.length === 0) && !error) {
        const seedCommittees = fallback.committees.map((c: any) => ({
          id: c.id,
          name: c.name,
          description: c.description,
          head: c.head,
          members: c.members,
        }));

        const { data: seeded, error: seedError } = await supabase
          .from("Committee")
          .insert(seedCommittees)
          .select();

        if (seeded && !seedError) return seeded;
      }
    } catch (e) {
      console.warn("Supabase query error for committees, falling back:", e);
    }
  }

  return fallback.committees;
}

export async function createInquiry(data: {
  name: string;
  email: string;
  phone: string;
  courseInterest: string;
  message: string;
}) {
  if (isSupabaseConfigured()) {
    try {
      const id = `inquiry-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      const { data: created, error } = await supabase
        .from("Inquiry")
        .insert([
          {
            id,
            name: data.name,
            email: data.email,
            phone: data.phone,
            courseInterest: data.courseInterest,
            message: data.message,
            status: "Pending",
          },
        ])
        .select()
        .single();

      if (created && !error) return created;
    } catch (e) {
      console.warn("Supabase save inquiry error, falling back:", e);
    }
  }

  // Fallback in-memory save
  const mockInquiry = {
    id: `inquiry-mock-${Date.now()}`,
    ...data,
    status: "Pending",
    createdAt: new Date().toISOString(),
  };
  fallback.inquiries.push(mockInquiry);
  return mockInquiry;
}
