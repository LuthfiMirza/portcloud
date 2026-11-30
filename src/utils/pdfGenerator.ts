import { jsPDF } from "jspdf";
import { UserProfile, Experience } from "@/context/AppContext";

export function generatePortfolioPdf(
  user: UserProfile,
  templateName: string,
  selectedExperiences: Experience[]
) {
  // Landscape A4 for portfolio presentation slides
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // Page 1: COVER
  doc.setFillColor(30, 58, 138); // Deep Navy #1E3A8A
  doc.rect(0, 0, pageWidth, pageHeight, "F");

  // Accent band
  doc.setFillColor(75, 85, 185);
  doc.rect(0, pageHeight - 35, pageWidth, 35, "F");

  doc.setTextColor(147, 197, 253);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("PORTCLOUD SHOWCASE", 25, 35);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(38);
  doc.text("PORTFOLIO", 25, 55);

  doc.setTextColor(191, 219, 254);
  doc.setFontSize(13);
  doc.text("EVENT PLANNER | BRAND COMMUNICATION", 25, 68);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.text("MARKETING COMMUNICATION", 25, 82);

  // Author Box
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(25, 110, 110, 18, 3, 3, "F");
  doc.setTextColor(30, 37, 94);
  doc.setFontSize(14);
  doc.text(user.name, 30, 122);

  // Template tag
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(11);
  doc.text(`Template: ${templateName}`, 25, pageHeight - 15);
  doc.text("PortCloud - Easy to Build, Ready to Shine!", pageWidth - 25, pageHeight - 15, { align: "right" });

  // Page 2: ABOUT ME
  doc.addPage();
  doc.setFillColor(246, 247, 255);
  doc.rect(0, 0, pageWidth, pageHeight, "F");

  doc.setFillColor(75, 85, 185);
  doc.rect(0, 0, pageWidth, 25, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.text("ABOUT ME", 25, 17);

  doc.setFillColor(255, 255, 255);
  doc.roundedRect(25, 40, pageWidth - 50, 130, 5, 5, "F");

  doc.setTextColor(30, 37, 94);
  doc.setFontSize(22);
  doc.text(user.name, 35, 60);

  doc.setTextColor(75, 85, 185);
  doc.setFontSize(13);
  doc.text(`${user.title} • ${user.location}`, 35, 70);
  doc.text(`${user.email} • ${user.phone}`, 35, 78);

  doc.setDrawColor(226, 229, 248);
  doc.line(35, 86, pageWidth - 35, 86);

  doc.setTextColor(50, 59, 130);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  const splitAbout = doc.splitTextToSize(user.about, pageWidth - 70);
  doc.text(splitAbout, 35, 98);

  // Skills
  doc.setFont("helvetica", "bold");
  doc.setTextColor(75, 85, 185);
  doc.text("KEY COMPETENCIES / KEAHLIAN:", 35, 135);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(30, 37, 94);
  doc.text(user.skills.join("   •   "), 35, 145);

  // Page 3 & onwards: Selected Experiences
  selectedExperiences.forEach((exp, idx) => {
    doc.addPage();
    doc.setFillColor(246, 247, 255);
    doc.rect(0, 0, pageWidth, pageHeight, "F");

    doc.setFillColor(75, 85, 185);
    doc.rect(0, 0, pageWidth, 25, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text(`EXPERIENCE ${idx + 1}: ${exp.role.toUpperCase()}`, 25, 17);

    doc.setFillColor(255, 255, 255);
    doc.roundedRect(25, 40, pageWidth - 50, 130, 5, 5, "F");

    doc.setTextColor(30, 37, 94);
    doc.setFontSize(20);
    doc.text(exp.role, 35, 60);

    doc.setTextColor(75, 85, 185);
    doc.setFontSize(13);
    doc.text(`${exp.company} ${exp.dept ? `| ${exp.dept}` : ""}`, 35, 70);

    doc.setTextColor(113, 123, 188);
    doc.setFontSize(11);
    doc.text(`Periode: ${exp.period}   |   Kategori: ${exp.category}   |   Lokasi: ${exp.location}`, 35, 78);

    doc.setDrawColor(226, 229, 248);
    doc.line(35, 86, pageWidth - 35, 86);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(50, 59, 130);
    doc.setFontSize(12);
    const splitDesc = doc.splitTextToSize(exp.description, pageWidth - 70);
    doc.text(splitDesc, 35, 98);
  });

  // Final Page: CONTACT & CLOSING
  doc.addPage();
  doc.setFillColor(30, 58, 138);
  doc.rect(0, 0, pageWidth, pageHeight, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(28);
  doc.text("LET'S GET WORK TOGETHER!", pageWidth / 2, 60, { align: "center" });

  doc.setTextColor(191, 219, 254);
  doc.setFontSize(14);
  doc.text("Feel free to reach out for opportunities and collaborations.", pageWidth / 2, 75, {
    align: "center",
  });

  doc.setFillColor(255, 255, 255);
  doc.roundedRect(pageWidth / 2 - 80, 100, 160, 45, 4, 4, "F");

  doc.setTextColor(30, 37, 94);
  doc.setFontSize(12);
  doc.text(`Email: ${user.email}`, pageWidth / 2, 114, { align: "center" });
  doc.text(`Phone / WhatsApp: ${user.phone}`, pageWidth / 2, 124, { align: "center" });
  doc.text(`LinkedIn: ${user.linkedin}`, pageWidth / 2, 134, { align: "center" });

  doc.save(`Portofolio_${user.name.replace(/\s+/g, "_")}.pdf`);
}

export function generateCvAtsPdf(
  user: UserProfile,
  selectedExperiences: Experience[]
) {
  // Portrait A4 for ATS standard CV
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  let cursorY = 25;

  // ATS HEADER (Centered, pure text, high parseability)
  doc.setTextColor(15, 23, 42); // Black/Slate #0F172A
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text(user.name.toUpperCase(), pageWidth / 2, cursorY, { align: "center" });

  cursorY += 7;
  doc.setTextColor(59, 73, 184); // Indigo
  doc.setFontSize(10);
  doc.text(
    "MARKETING COMMUNICATION | EVENT PLANNING | BRAND COMMUNICATION",
    pageWidth / 2,
    cursorY,
    { align: "center" }
  );

  cursorY += 5;
  doc.setTextColor(71, 85, 105);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(
    `${user.location}  |  ${user.phone}  |  ${user.email}`,
    pageWidth / 2,
    cursorY,
    { align: "center" }
  );

  cursorY += 5;
  doc.setDrawColor(30, 41, 59);
  doc.setLineWidth(0.5);
  doc.line(20, cursorY, pageWidth - 20, cursorY);

  // SECTION 1: Ringkasan Profesional
  cursorY += 9;
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Ringkasan Profesional", 20, cursorY);

  cursorY += 5;
  doc.setTextColor(51, 65, 85);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  const aboutLines = doc.splitTextToSize(
    `${user.about} Berkomitmen untuk memberikan kontribusi nyata dalam perencanaan program pemasaran strategis, koordinasi kegiatan berskala besar, serta komunikasi merek yang efektif.`,
    pageWidth - 40
  );
  doc.text(aboutLines, 20, cursorY);
  cursorY += aboutLines.length * 5 + 4;

  // SECTION 2: Pengalaman Kerja
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Pengalaman Kerja", 20, cursorY);
  cursorY += 5;

  selectedExperiences.forEach((exp) => {
    doc.setTextColor(15, 23, 42);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.text(`${exp.role} - Staff Intern`, 20, cursorY);

    cursorY += 4.5;
    doc.setTextColor(71, 85, 105);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(9);
    doc.text(`${exp.company} (${exp.period})`, 20, cursorY);

    cursorY += 4.5;
    doc.setTextColor(51, 65, 85);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);

    const bullets = [
      `Menyusun perencanaan marketing untuk mendukung peningkatan engagement ${exp.company}.`,
      "Membuat laporan kegiatan dan pencapaian secara berkala setiap bulan.",
      "Membantu komunikasi, koordinasi antar divisi, serta pelaksanaan operasional program.",
    ];

    bullets.forEach((bullet) => {
      doc.text("•  " + bullet, 24, cursorY);
      cursorY += 4.5;
    });

    cursorY += 2;
  });

  // SECTION 3: Riwayat Pendidikan
  cursorY += 3;
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Riwayat Pendidikan", 20, cursorY);

  cursorY += 5;
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(`S1 Manajemen - ${user.education}`, 20, cursorY);

  cursorY += 4.5;
  doc.setTextColor(71, 85, 105);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(9);
  doc.text("Sedang Menempuh Pendidikan", 20, cursorY);

  // SECTION 4: Keterampilan & Kompetensi
  cursorY += 8;
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Keterampilan & Kompetensi", 20, cursorY);

  cursorY += 5;
  doc.setTextColor(51, 65, 85);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  const skillsList = [
    "Marketing Planning",
    "Marketing Communication",
    "Event Planning & Coordination",
    "Brand Communication",
    "Customer Engagement",
    "Public Relations",
    "Marketing Reporting",
    "Administrasi dan Operasional Event",
  ].join(", ");
  const skillLines = doc.splitTextToSize(skillsList, pageWidth - 40);
  doc.text(skillLines, 20, cursorY);

  doc.save(`CV_ATS_${user.name.replace(/\s+/g, "_")}.pdf`);
}
