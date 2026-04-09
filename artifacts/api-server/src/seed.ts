import { db } from "@workspace/db";
import { newsTable, staffTable } from "@workspace/db/schema";

async function seed() {
  const existingNews = await db.select().from(newsTable).limit(1);
  if (existingNews.length === 0) {
    await db.insert(newsTable).values([
      {
        title: "Gjimnazi Asim Vokshi fiton çmimin e parë në Olimpiadën Kombëtare të Matematikës",
        excerpt: "Nxënësit tanë shfaqën aftësi të jashtëzakonshme dhe siguruan vendin e parë në olimpiadën kombëtare, duke përfaqësuar me krenari shkollën tonë.",
        content: "Gjimnazi Asim Vokshi arriti një tjetër moment historik kur nxënësi i klasës 12-të, Arbër Hoxha, fitoi medaljen e artë në Olimpiadën Kombëtare të Matematikës 2024.\n\nArb-ri përfaqëson shkollën tonë me krenari dhe rezultati i tij është fryt i punës së palodhur dhe përkushtimit të tij, por edhe i mentorimit të mrekullueshëm nga profesori i matematikës, Z. Gentian Mema.\n\nSuksesi i tij do ta çojë të përfaqësojë Shqipërinë në Olimpiadën Ndërkombëtare të Matematikës që do të mbahet në Budapest gjatë gushtit të vitit 2024.\n\nDrejtoria e shkollës shpreh krenari të madhe për këtë arritje dhe inkurajon të gjithë nxënësit të angazhohen me pasion në studimet e tyre.",
        category: "Suksesi",
        imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=600&fit=crop",
      },
      {
        title: "Inaugurimi i Laboratorit të Ri të Shkencave Kompjuterike",
        excerpt: "Shkolla jonë hap laboratorin e ri të teknologjisë, i pajisur me 40 kompjuterë të fundit dhe infrastrukturë moderne për mësimdhënie dixhitale.",
        content: "Gjimnazi Asim Vokshi hapi sot laboratorin e ri të shkencave kompjuterike, një investim i rëndësishëm në të ardhmen e nxënësve tanë.\n\nLaboratori, i financuar pjesërisht nga donatorë privatë dhe fondet e shkollës, është i pajisur me 40 kompjuterë të fundit model, një server lokal për projekte të ndara dhe softuerë modernë të programimit.\n\nProfesori i informatikës, Znj. Anisa Kelmendi, shprehu entuziazëm: 'Ky laborator do të hapë mundësi të reja për nxënësit tanë të eksplorojnë programimin, robotikën dhe inteligjencën artificiale nga mosha e re.'\n\nLaboratori do të jetë i disponueshëm edhe pas orëve të mësimit për nxënësit që duan të punojnë në projekte personale.",
        category: "Ngjarje",
        imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop",
      },
      {
        title: "Shkëmbim kulturor me Gjimnazin 'Dante Alighieri' të Romës",
        excerpt: "Delegacioni i studentëve tanë vizitoi Romën për një javë të mrekullueshme shkëmbimi kulturor, duke forcuar lidhjet evropiane të shkollës.",
        content: "Njëzet nxënës të klasave 10-11 kaluan një javë të paharrueshme në Romë falë marrëveshjes së shkëmbimit kulturor me Gjimnazin 'Dante Alighieri'.\n\nGjatë vizitës, nxënësit morën pjesë në mësime të përbashkëta me kolegët italianë, vizituan qendrat historike të Romës dhe prezantuan kulturën dhe traditat shqiptare para audiencës italiane.\n\nNxënësi Edi Haxhiu shprehej emocionuar: 'Kjo përvojë ndryshoi mënyrën time të të menduarit. Kuptova se sa shumë kemi të përbashkët me rinjtë europianë, dhe sa shumë mund të mësojmë nga njëri-tjetri.'\n\nDrejtori i shkollës konfirmoi se ky program do të vazhdojë çdo vit dhe janë duke negociuar marrëveshje të ngjashme me shkolla në Gjermani dhe Francë.",
        category: "Aktivitete",
        imageUrl: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&h=600&fit=crop",
      },
      {
        title: "Rezultate të shkëlqyera në Provimet e Maturës 2024",
        excerpt: "Klasa e diplomimit 2024 shënoi rezultatin mesatar më të lartë në historinë e shkollës, me 94% të nxënësve duke kaluar me nota mbi 8.",
        content: "Viti akademik 2023-2024 shënoi një moment historik për Gjimnazin Asim Vokshi, pasi klasa e diplomimit arriti rezultatin mesatar prej 8.7 pikësh - numri më i lartë ndonjëherë.\n\nNjë total prej 142 nxënës morën diplomën e Maturës Shtetërore, me 28 prej tyre duke arritur notën maksimale 10 në lëndën e tyre kryesore.\n\nSherife Hasani, nxënësja e parë e klasës, u pranua në Universitetin e Bolonjës me bursë të plotë, ndërsa shumë të tjerë u pranuan në universitetet kryesore shqiptare dhe europiane.\n\nDrejtoria falenderoi të gjithë mësuesit dhe prindërit për mbështetjen e vazhdueshme gjatë gjithë vitit akademik.",
        category: "Suksesi",
        imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop",
      },
      {
        title: "Festivali i Arteve 'Shkolla Jote' 2024",
        excerpt: "Festivali vjetor i arteve sjell bashkë talentet muzikore, pikturale dhe teatrale të shkollës në një festë të jashtëzakonshme kreativiteti.",
        content: "Festa e arteve të shkollës sonë u mbajt me sukses të madh javën e kaluar, duke mbledhur mbi 500 spektatorë - prindër, nxënës dhe anëtarë të komunitetit.\n\nEventi tre-ditor prezantoi talente të jashtëzakonshme: kori i shkollës interpretoi gjashtë vepra muzikore, grupi i teatrit vuri në skenë një shfaqje origjinale, dhe galeritë e arteve pamore ekspozuan mbi 200 vepra të nxënësve.\n\nMomenti kulminant i festivalit ishte performance e ansamblit të muzikës popullore, i cili interpretoi vepra nga trashëgimia muzikore shqiptare duke marrë duartrokitje frenetike nga audienca.\n\nFestivali do të mbetet në kujtesën e të gjithëve si një festë e kreativitetit, bashkimit dhe talenteve të pashfrytëzuara të rinisë shqiptare.",
        category: "Aktivitete",
        imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&h=600&fit=crop",
      },
      {
        title: "Njoftime të Rëndësishme për Regjistrimet 2024-2025",
        excerpt: "Regjistrimet për vitin akademik 2024-2025 janë hapur. Afati i fundit për dorëzimin e dokumenteve është 30 qershor.",
        content: "Gjimnazi Asim Vokshi njofton se janë hapur regjistrimet për vitin akademik 2024-2025 për nxënësit e klasës 10-të.\n\nKriteret e pranimit:\n• Nota mesatare minimale 8.0 nga klasa 9-të\n• Kalimi i testit të pranimit (Matematikë dhe Gjuhë Shqipe)\n• Intervistë me komisionin e pranimit\n\nDokumentet e nevojshme:\n• Çertifikata e lindjes\n• Librezë shkollore e viteve 6-9\n• Fotografi dokumenti\n• Deklaratë e prindërve\n\nTestet e pranimit do të mbahen me 15 dhe 16 qershor 2024. Rezultatet do të publikohen brenda 5 ditëve pune.\n\nPër informacion të mëtejshëm, vizitoni sekretarinë e shkollës ose kontaktoni ne në adresën tonë të emailit.",
        category: "Njoftime",
        imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop",
      },
    ]);
  }

  const existingStaff = await db.select().from(staffTable).limit(1);
  if (existingStaff.length === 0) {
    await db.insert(staffTable).values([
      { name: "Dr. Artan Doda", role: "Drejtori i Shkollës", department: "Drejtori", email: "artan.doda@asimvokshi.edu.al", yearsExperience: 22, photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&face" },
      { name: "Znj. Eriola Myrtaj", role: "Drejtore e Kurrikulës", department: "Drejtori", email: "eriola.myrtaj@asimvokshi.edu.al", yearsExperience: 15, photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop&face" },
      { name: "Z. Gentian Mema", role: "Profesor i Matematikës", department: "Matematikë", email: "gentian.mema@asimvokshi.edu.al", yearsExperience: 18, photoUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop&face" },
      { name: "Znj. Arta Teli", role: "Profesore e Gjuhës Shqipe", department: "Gjuhë-Letërsi", email: "arta.teli@asimvokshi.edu.al", yearsExperience: 12, photoUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop&face" },
      { name: "Z. Blerim Hoxha", role: "Profesor i Fizikës", department: "Shkenca", email: "blerim.hoxha@asimvokshi.edu.al", yearsExperience: 20, photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=500&fit=crop&face" },
      { name: "Znj. Anisa Kelmendi", role: "Profesore e Informatikës", department: "Shkenca", email: "anisa.kelmendi@asimvokshi.edu.al", yearsExperience: 8, photoUrl: "https://images.unsplash.com/photo-1601288496920-b6154fe3626a?w=400&h=500&fit=crop&face" },
      { name: "Z. Petrit Suli", role: "Profesor i Historisë", department: "Gjuhë-Letërsi", email: "petrit.suli@asimvokshi.edu.al", yearsExperience: 25, photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&face" },
      { name: "Znj. Fatmira Zajmi", role: "Profesore e Anglishtes", department: "Gjuhë e Huaj", email: "fatmira.zajmi@asimvokshi.edu.al", yearsExperience: 10, photoUrl: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=500&fit=crop&face" },
      { name: "Z. Sokol Braho", role: "Profesor i Kimit", department: "Shkenca", email: "sokol.braho@asimvokshi.edu.al", yearsExperience: 16, photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop&face" },
      { name: "Znj. Mirela Çela", role: "Profesore e Italishtes", department: "Gjuhë e Huaj", email: "mirela.cela@asimvokshi.edu.al", yearsExperience: 14, photoUrl: "https://images.unsplash.com/photo-1551836022-4c4c79ecde51?w=400&h=500&fit=crop&face" },
      { name: "Z. Ardian Lika", role: "Profesor i Edukim Fizik", department: "Edukim Fizik", email: "ardian.lika@asimvokshi.edu.al", yearsExperience: 11, photoUrl: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=400&h=500&fit=crop&face" },
      { name: "Znj. Dorina Popa", role: "Profesore e Arteve", department: "Arte", email: "dorina.popa@asimvokshi.edu.al", yearsExperience: 9, photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop&face" },
    ]);
  }

  console.log("Seeding complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
