TFM 2.0
## Version


| **Date** | **Ver** | **Description** | **Author** | **Checker** |
| :---: | :---: | :---: | :---: | :---: |
| 30 July’26 | 1.0 | Initial draft | Rahardi Prakoso &Muhammad Irhas Nasrulloh | Fitria Khairunissa |
## Approval Process


| **Nama / Jabatan** | **Status** | **Tanggal persetujuan** | **Catatan** |
| :---: | :---: | :---: | :---: |
| Gunawan Wibisono / Carpooling Manager | - | - | - |
| Yusha Sinatrya / GM Operasi PPT Nasional | - | - | - |
## Latar belakang dan Tujuan
**Kenapa**: Masalah utamanya adalah utilisasi armada yang masih rendah. Banyak trip yang sebenarnya memiliki pickup dan rute searah, tetapi tetap dijalankan sendiri-sendiri — satu booking, satu unit, satu driver. Akibatnya, banyak kapasitas unit dan driver yang tidak terpakai secara optimal. Kebutuhan ini pertama kali muncul dari salah satu customer.

Sebagai bukti pendukung, tim ops pernah menerapkan cara ini secara manual pada customer tersebut, dan tercatat peningkatan utilisasi armada hingga 70%.

**Bagaimana**: Mengubah alur reservasi di myBB agar user dapat memilih opsi "Car Sharing" saat melakukan booking. Dispatcher di Carpool Portal kemudian mencari dan memvalidasi kandidat partner perjalanan yang searah secara manual, ****dibantu preview rute dari OSRM (OSRM hanya me-render rute gabungan, tidak menentukan searah/tidak secara otomatis — keputusan searah sepenuhnya penilaian manual dispatcher**)** dan Google Maps untuk finalisasi visual. Driver dan unit di-assign per order, dan Driver App menjalankan beberapa order tersebut dalam satu rangkaian trip, sekaligus mencatat biaya per segmen.

**Apa:** Fitur Car Sharing pada My BlueBird (reservasi), Carpool Portal (dispatch & order operation), dan Driver App (eksekusi & pencatatan biaya). Kapasitas maksimum 4 penumpang total per grup, termasuk reserver.
## Success metrics
TBD
## Persona Pengguna
- **Customer (myBB)**: Karyawan perusahaan partner (customer) yang membuat reservasi.

- **Dispatcher (Carpool Portal)**: Tim internal yang mencari dan memvalidasi kandidat partner, meng-assign driver dan unit, serta melakukan koreksi biaya segmen bila diperlukan.

- **Driver (Driver App):** Menjalankan trip multi-order dalam satu rangkaian, menginput KM dan expense per segmen.
## In-Scope
- Car sharing

  - Reservasi car sharing di myBB

  - Carpool Portal

  - Driver App

- Chat & VoIP

  - Non-Car sharing reservation

  - Car sharing reservation

- Utilization Dashboard

  - For internal user only using QuickSight

  - For external user with monthly email report

- Payslip PKWT Driver
## Out-Scope
- Car-sharing pada poin poin berikut

  - Trip type = roundTrip

  - Perkiraan rute kendaraan Ganjil – Genap

  - Car-sharing dengan lintas customer/company

- Recurring Order

- Feature titip reimburse

- Payslip Driver non PKWT

- Utilization dashboard

  - For external user
## Definisi, Akronim, dan Singkatan


| Istilah | Kepanjangan | Definisi |
| --- | --- | --- |
| Total Passenger | - | Jumlah penumpang termasuk reserver sendiri. Isi 1 = solo, isi 4 = reserver + 3 tambahan (cap yang berlaku saat ini) |
| Find Partner / Confirmation / Confirm | - | Status di level Order untuk proses matching car sharing |
| OSRM | Open Source Routing Machine | Engine internal untuk memeriksa secara otomatis apakah rute kandidat searah |
| Alokasi biaya segmen | - | Setiap passenger menanggung biaya dari titik turun sebelumnya sampai titik turunnya sendiri |
| AK | Administrasi Keuangan | Fungsi finance yang menangani payroll, billing dan invoicing |
| MyBB | My Bluebird | Aplikasi reservasi yang digunakan customer |
| Carpool Portal | - | Dashboard dispatcher untuk order management dan dispatch |
| DA | Driver App | Aplikasi driver untuk menjalankan trip dan menginput biaya |
| Order car sharing | - | Order yang berisi lebih dari satu reservasi (dari user/reserver berbeda). Karena tiap reservasi butuh jarak & biaya terpisah untuk billing masing-masing, KM wajib dicatat di tiap batas reservasi. |
| Reservasi Multi-destination |  | Satu reservasi/satu user dengan banyak titik tujuan. Karena driver mengantar orang yang sama, tidak perlu KM/extra per titik tujuan; cukup dikonsolidasi sekali di akhir (perilaku existing, tidak berubah). |
## High level Flow
- Car Sharing – Diagram flow [link](https://bluebirdgroup365.sharepoint.com/:b:/s/BBITProduct/IQCPb3n2VQfbT58jAJN3VhCSAcnreBxQUPlem13-XPhzwAY?e=PLXpr9)

  - Car Sharing menggabungkan beberapa reservasi trip yang rute dan waktu pickup-nya searah ke dalam satu unit dan satu driver, dengan tujuan menaikkan utilisasi armada yang saat ini rendah — banyak trip berjalan sendiri-sendiri (satu booking, satu unit, satu driver) padahal punya potensi digabung. Kebutuhan ini muncul dari salah satu customer, dan saat tim ops pernah mencoba pola ini secara manual, utilisasi armada tercatat naik hingga 70%.

  - Alurnya melintasi tiga platform: reservasi dimulai di myBB (user memilih opsi Car Sharing, opsional melalui approval customer), lanjut ke Carpool Portal di mana dispatcher mencari dan memvalidasi kandidat partner trip secara manual ****dibantu preview rute OSRM (murni render, bukan penentu searah otomatis) dan Google Maps untuk verifikasi visual final (keputusan searah sepenuhnya manual dispatcher) — lalu meng-assign driver dan unit per order, dan berakhir di Driver App yang menjalankan beberapa order tersebut sebagai satu rangkaian trip sambil mencatat KM dan biaya per segmen.

- VoIP – diagram flow [link](https://bluebirdgroup365.sharepoint.com/:b:/s/BBITProduct/IQArkmNvUSxSS7KSAoDRL7R_AR5-oa02-L6iz3Dgml-uXFs?e=sEhlI4)

  - VoIP menyediakan fitur chat dan call langsung antara requestor (webview myBB) dan driver (Driver App), supaya kedua pihak bisa saling memberi dan menerima informasi selama trip berlangsung.

  - Fitur ini hanya aktif selama order berstatus "Ready to Pick Up" hingga "End Trip" — di luar rentang itu, tombol chat/call tidak tersedia. Data driver dan requestor (nama dan nomor telepon) dienkripsi, dan sistem memberi notifikasi red dot (tanpa angka counter) untuk pesan yang belum dibaca.

  - Saat terjadi pergantian driver — baik karena perubahan kontrak maupun fitur pengganti — akses chat/call driver lama otomatis diputus dan tamu langsung tersambung ke driver baru, sehingga kontinuitas komunikasi tetap terjaga.

- Utilization Dashboard – Diagram flow [link](https://bluebirdgroup365.sharepoint.com/:b:/s/BBITProduct/IQAipamP4PofQ6ar-Uwi8HYPAcGoq6ITZYmo3FtcCyaGXD0?e=wwBBJr)

  - Utilization Dashboard terdiri dari 4 sub-dashboard — Vehicle Allocation (heatmap real-time jam x unit), Top 10 User (ranking KM/Jam/Order), Blocking User Dashboard (mendeteksi durasi pemakaian ≥7 jam dengan jarak tempuh ≤26KM), dan Vehicle & Driver Performance (rata-rata KM per Order) 

  - Data bersumber dari kombinasi database internal reservasi dan J-Log, refresh batch setiap 24 jam kecuali Vehicle Allocation yang real-time.

  - Akses dashboard berjenjang berdasarkan role: Super Admin melihat semua customer, Admin hanya customer yang ditangani, dan PIC Customer terkunci ke datanya sendiri. 

  - Selain akses langsung ke quickSight, ada jalur distribusi otomatis ke customer lewat email tiap tanggal 1 pagi berisi 3 screenshot QuickSight terpisah (Vehicle Allocation tidak diikutkan dalam email ini).

- Payslip PKWT driver – Diagram flow [link](https://bluebirdgroup365.sharepoint.com/:b:/s/BBITProduct/IQBa-mSLIdwdTLlDJ8-ysCHKAe-reIRUbHKyL8xkA_O3-M4?e=68yAJs)

  - Fitur ini memungkinkan driver melihat dan mengunduh payslip (rincian penerimaan seperti gaji pokok dan overtime, serta rincian potongan seperti BPJS dan PPh21) untuk periode bulan-tahun tertentu langsung dari Driver App.

  - Alur datanya bersumber dari SAP, yang mem-push data ke ETS, kemudian diambil (get) oleh Driver App. Driver memilih kombinasi bulan dan tahun; kombinasi yang belum tersedia payslip-nya otomatis di-disable di UI.
## Figma design
- Car Sharing feature (still draft)

  - Carpool Portal – Figma [link](https://www.figma.com/design/TZsmaJrR2Ln7ZzZqwa59pz/Order-Management?node-id=7623-173487&t=kogi1nCL5KBmQvZt-4)

  - MyBB – Figma [link](https://www.figma.com/design/EO2irGsfZDjqLzPBA0DaOg/A.-TFM%E3%83%BBOrder?node-id=10022-94652&t=DhJcWBYUANL1GJ3O-0)

  - Driver App – Figma link (still on progress by DA team)

- VoIP

  - MyBB

    - Figma [link](https://www.figma.com/design/EO2irGsfZDjqLzPBA0DaOg/A.-TFM%E3%83%BBOrder?node-id=9479-48371&t=IM5oREndOxddiaSP-4)

    - Figma [link](https://www.figma.com/design/6ezOMonoXnRfVBvbZlB3oG/F.-Navigation%E3%83%BBChat?node-id=21917-41431&t=efXVEDclhYS0LTOx-4)

  - DA – Figma link (TBA)
## System Impact
- Car sharing

| Tim | Dampak |
| :---: | :---: |
| BE (Order – Management) | Memperbarui validasi cap passenger menjadi 4, status tracking di level Order, tidak perlu endpoint batch-assign baru. |
| FE - MyBB | Form reservasi: field Total Passenger, checkbox car sharing, tooltip risiko, halaman Detail Perjalanan (info partner, tombol Confirm/Decline) |
| Carpool Portal (tfm-dashboard) | Order Management: UI suggestion, integrasi OSRM, generate link Google Maps, UI assign per order, UI koreksi biaya segmen |
| Driver App (DA) | Card yang mengelompokkan beberapa order, input KM/expense per segmen, satu passcode per grup |
| Design | Membuat design + journey dari user pada 3 platform (myBB, DA, dan Carpool Portal) |
## Feature List
### Car Sharing
#### Konfigurasi Toggle Car Sharing per Customer (Customer Management)
Aktifkan/Nonaktifkan Fitur Car Sharing per Customer User story: **As a** Admin/Super Admin di Carpool Portal, **I want** mengaktifkan atau menonaktifkan fitur Car Sharing per customer melalui menu Customer Management, **so that** customer yang belum siap/tidak diinginkan tidak ter-expose ke fitur Car Sharing tanpa mengganggu order yang sudah berjalan.

**Acceptance Criteria:**

1. Tersedia parameter `car_sharing_enabled` (true/false) di menu Customer Management, berlaku di level customer keseluruhan (bukan per branch/kontrak).

2. Default value untuk customer existing saat fitur ini rilis adalah false

3. Admin yang berhak merubah configurasi ini adalah sesuai dengan penyesuaian saat ini

Reservasi MyBB Mengikuti Status Toggle Customer User story: **As a** reserver, **I want** opsi Car Sharing di form reservasi saya otomatis menyesuaikan status toggle customer saya, **so that** saya tidak melihat opsi yang sebenarnya tidak berlaku untuk saya.

**Acceptance Criteria:**

1. Ketika `car_sharing_enabled` = False untuk customer saya, opsi/checkbox "Car Sharing" & passenger tidak ditampilkan di form reservasi myBB, terlepas dari trip type yang dipilih.

2. Reservasi tetap dapat dibuat, mengikuti flow reservasi normal (non-car-sharing) yang sudah ada saat ini.

Dispatcher Tetap Memproses Order Car Sharing Lama Setelah Toggle Dinonaktifkan User story: **As a** dispatcher, **I want** tetap bisa memproses order car-sharing yang sudah ada sebelum toggle customer dinonaktifkan, **so that** transisi konfigurasi tidak mengganggu order yang sedang berjalan.

**Acceptance Criteria:**

1. Order yang sudah ber-flag car_sharing = true sebelum toggle di-set False tetap tampil di Order Management dengan flag tersebut, dan dispatcher tetap dapat melakukan "cari pasangan"/grouping untuk order-order ini sampai selesai diproses.

2. Order baru yang dibuat setelah toggle di-set False tidak akan pernah membawa flag car_sharing = true

3. Edge case

   1. order yang sudah di-assign ke driver + unit sebelum toggle di-set False tetap berjalan normal sampai `end_trip` dan koreksi biaya segmen

   2. order lama yang gagal mendapat pasangan (karena pool kandidat mengecil seiring waktu setelah toggle off) pada akhirnya dapat di-dispatch dispatcher sebagai order solo (non-grouped). Order tersebut tetap tercatat dengan flag car_sharing = true di data historis.

#### Reservasi Car Sharing (MyBB)
Pilih Opsi Car Sharing Saat Reservasi User story: **As a** reserver, **I want** dapat memilih opsi car sharing saat reservasi, **so that** bisa berbagi slot dengan reserver lain yang searah.

Acceptance criteria:

1. Ketika user mencentang checkbox "Car Sharing", terdapat tooltip informasi risiko yang dapat diklik dan berisi informasi risiko yang akan terjadi jika user melakukan perjalanan car sharing (copy masih menunggu design, belum final).

2. Ketika checkbox car sharing sudah dicentang dan user mengisi Total Passenger ≤4, opsi car sharing tetap dapat digunakan. Jika diisi ≥5, opsi car sharing otomatis tidak dapat dipilih.

3. Ketika trip type yang dipilih bukan One-Way, opsi car sharing tidak dapat dicentang sama sekali.

Lihat Status Reservasi Car Sharing di Setiap Tahap User story:  **As a** reserver, **I want** melihat status reservasi car sharing saya jelas di setiap tahap, **so that** saya tahu kapan harus mengambil aksi dan kapan cukup menunggu.

Acceptance criteria: *Status lifecycle* *reservasi*

1. Customer dengan config approval = True:

   1. Reservasi dibuat → status `Waiting for Approval` (tab Daftar Pengajuan: Semua dan Waiting for Approval).

   2. Leader/approver approve → status otomatis `Approved` (tab: Semua dan Approved) → tanpa jeda aksi tambahan, otomatis lanjut ke `Finding Trip Partner` (tab: Semua dan Approved) — dispatcher mulai mencari & memvalidasi kandidat partner, driver dan unit belum di-assign.

2. Customer dengan config approval = False:

   3. Reservasi dibuat → langsung berstatus `Finding Trip Partner`, driver dan unit belum di-assign.

3. Setelah dispatcher assign driver + unit (semua customer):

   4. Status naik ke `Waiting for Confirmation` (tab: Semua, Approved).

   5. Jika jam pickup user tidak berubah: tidak perlu konfirmasi apa pun, reservasi otomatis lanjut ke status final `Confirm`.

   6. Jika jam pickup user berubah: user menerima notifikasi (lihat User Story 4 — Notifikasi Saat Dispatch), diarahkan ke halaman Detail Perjalanan yang berisi: Reservation ID; waktu perjalanan (ditampilkan kalau jam berubah); titik jemput lama vs titik jemput baru (ditampilkan kalau lokasi berubah); nama penumpang; informasi partner (nama/divisi/departemen); rute lengkap; tombol Confirm/Decline.

      1. User pilih Confirm → status `Confirm` → reservasi otomatis pindah dari Daftar Pengajuan ke My Trips.

      2. User pilih Decline, sisa waktu ke jam pickup > X jam → status kembali ke `Finding Trip Partner`, dispatcher mencari kandidat partner baru (looping). Tidak ada batas jumlah pengulangan reject.

      3. User tidak merespons (Confirm maupun Decline) ATAU Decline saat sisa waktu ke jam pickup ≤X jam (X = config BE per customer, sama dengan config timeout existing) → status otomatis `Confirm` → My Trips. Berlaku sama baik user belum pernah Decline maupun sudah sempat Decline lalu diam — TIDAK ada lagi loop balik ke Finding Trip Partner.

   7. Jika konfigurasi approval customer diaktifkan (True), tombol Edit/Cancel akan hilang setelah status menjadi `Approved`.

   8. Jika konfigurasi approval dinonaktifkan (False), tombol Edit/Cancel hilang setelah dispatcher meng-assign driver dan unit.

4. Edge case:

   9. Reject boleh berulang tanpa batas JUMLAH, dibatasi murni oleh WAKTU (begitu sisa waktu ke pickup ≤X jam, auto-confirm terjadi berapa pun sudah berapa kali reject sebelumnya).

   10. Member lain dalam grup car sharing tidak terdampak oleh proses Decline/auto-confirm 1 member — trip mereka tetap berjalan seperti biasa.

   11. Setelah order terkunci (melewati approval/assign), tidak ada jalur cancel manual — satu-satunya jalan keluar adalah auto-confirm otomatis atau menghubungi dispatcher.

5. Di luar scope fitur ini: car sharing untuk round-trip; car sharing lintas customer.

*My Trips*

1. My Trips menampung reservasi yang sudah berstatus final: car sharing = `Confirm`; non-car-sharing = begitu driver + unit sudah di-assign oleh dispatcher.

2. Begitu reservasi masuk My Trips, otomatis tidak lagi tampil di Daftar Pengajuan (dipindah, bukan digandakan).

Prioritaskan Reservasi yang Butuh Perhatian di Submission List User story: **As a** reserver, **I want** submission list saya menampilkan reservasi yang butuh perhatian saya di posisi yang mudah ditemukan, **so that** saya tidak melewatkan batas waktu konfirmasi.

Acceptance criteria:

1. Default: seluruh reservasi diurutkan berdasarkan waktu reservasi dibuat, terbaru dulu — berlaku untuk semua status termasuk `Waiting for Approval` (status ini tidak mendapat perlakuan urutan khusus, ikut aturan default).

2. Pengecualian: reservasi berstatus `Waiting for Confirmation` selalu tampil paling atas, di atas status apa pun lainnya (termasuk di atas Waiting for Approval), tidak peduli kapan reservasi itu dibuat — berlaku juga di dalam tab Approved.

3. Jika ada lebih dari 1 reservasi berstatus `Waiting for Confirmation`, urutan sesama mereka: jam pickup paling dekat ke waktu sekarang tampil lebih dulu; jika jam pickup persis sama, yang lebih dulu dibuat (created_time) tampil lebih atas.

4. Tie-break umum lain (jam pickup persis sama, di luar konteks poin 3): waktu reservasi dibuat (created_at) — lebih dulu dibuat, tampil lebih atas.

Terima Notifikasi Jelas Saat Reservasi Mendapat Driver/Unit User story: **As a** reserver, **I want** mendapat notifikasi yang jelas saat reservasi saya sudah dapat driver/unit, **so that** saya tahu baik saya perlu konfirmasi atau tidak.

Acceptance criteria: *Kondisi A — user perlu konfirmasi (jam pickup dan/atau titik jemput berubah dari yang user input awal)*

1. Push notification dari myBB dikirim: informasi bahwa user harus melakukan konfirmasi car sharing untuk melanjutkan perjalanannya.

2. Copy push notification dibedakan menurut apa yang berubah:

   1. Hanya jam pickup berubah → copy menyebut perubahan waktu.

   2. Hanya titik jemput berubah → copy menyebut perubahan titik jemput.

   3. Keduanya berubah → copy menyebut eksplisit KEDUANYA berubah (waktu & titik jemput), bukan digabung jadi 1 kalimat generik.

3. Notifikasi dikirim segera setelah dispatcher assign driver+unit, tidak menunggu anggota grup lain selesai konfirmasi.

*Kondisi B — user tidak perlu konfirmasi (jam pickup* *tidak* *berubah)*

1. Push notification dari myBB dikirim: informasi bahwa user sudah mendapat mobil untuk perjalanannya.

2. Dikirim segera setelah dispatcher assign driver+unit.

Menolak Grouping Car Sharing dengan Memberikan Alasan User story: **As a** reserver, **I want** menolak grouping car sharing yang dibuat dispatcher dengan memberikan alasan, **so that** keputusan saya tercatat jelas.

Acceptance criteria:

1. Trigger popup: Popup Decline adalah modifikasi dari popup Confirm/Decline existing di halaman Detail Perjalanan (order berstatus Waiting for Confirmation), muncul saat user menekan tombol "Decline".

2. Struktur popup — dropdown alasan (wajib dipilih):

   1. "Jadwal perjalanan saya berubah"

   2. "Saya tidak bersedia berbagi kendaraan dengan penumpang lain"

   3. "Waktu/rute perjalanan menjadi kurang sesuai"

   4. "Titik jemput baru tidak sesuai"

   5. "Lainnya"

3. Tombol "Close" — menutup popup tanpa aksi; status order tetap `Waiting for Confirmation`, tidak dihitung sebagai respons.

Pilih Re-grouping atau Batalkan Penuh Saat Menolak

User story:

**As a** reserver, **I want** memilih antara mencari partner baru (re-grouping) atau membatalkan reservasi saya sepenuhnya saat menolak grouping, **so that** saya punya kendali penuh atas rencana perjalanan saya.

Acceptance criteria:

1. Aksi "Decline and Re-grouping": status kembali ke `Finding Trip Partner`/`Need to Dispatch`, dispatcher cari kandidat baru, tidak ada batas jumlah pengulangan, member lain di grup tidak terdampak. Alasan tercatat di audit trail.

2. Aksi "Reject and Cancel Reservation" — kapabilitas baru:

   1. Cakupan pembatalan hanya order milik user tersebut (member-level) — reuse mekanisme "Cancel Per-Member Car Sharing (Pre-Trip)" yang sudah ada: order hilang dari My Trips/Daftar Pengajuan, member lain tetap berjalan normal, trigger info update ke Driver App (info placeholder → final sesuai mekanisme existing).

   2. Driver/unit yang sudah di-assign tetap valid untuk member tersisa, walau order yang dibatalkan adalah order acuan awal grup — tidak perlu tindakan manual dispatcher.

   3. Alasan tercatat di audit trail.

Popup Reject Wajib Diisi Alasan Sebelum Dilanjutkan

User story:

**As a** reserver, **I want** popup reject tidak bisa dilanjutkan tanpa saya memberi alasan, **so that** tidak ada penolakan tanpa keterangan.

Acceptance criteria:

1. Popup menyediakan dua tombol aksi: "Decline and Re-grouping" dan "Decline and Cancel Reservation".

2. Kedua tombol disabled selama dropdown alasan (lihat User Story 1) belum dipilih.

Reject Grouping & Cancel Reservation (MyBB)

User story:

As a reserver, I want reservasi saya tetap berjalan sebagai perjalanan normal walau seluruh calon partner car sharing saya keluar dari grup, so that saya tidak kehilangan driver/unit yang sudah di-assign hanya karena partner saya mundur.

Acceptance criteria:

1. Jika seluruh anggota grup selain 1 anggota terakhir keluar — baik lewat "Decline and Re-grouping" maupun "Decline and Cancel Reservation" — maka anggota tersisa otomatis dikonversi jadi non-car-sharing. Berlaku untuk ukuran grup awal berapa pun (2, 3, 4 anggota), tidak dibatasi contoh 3-reservasi.

2. Konversi terjadi otomatis di sistem — tidak perlu aksi dispatcher.

3. Driver/unit yang sudah ter-assign ke order tersisa tetap valid, tidak perlu re-assign manual.

4. Database: order ini dicatat dengan penanda/field terpisah ("awalnya car sharing, jatuh ke non-car sharing") — bukan sekadar flag car_sharing di-flip ke false — supaya tetap bisa dibedakan dari order yang memang non-car-sharing sejak awal, untuk akurasi Utilization Dashboard/success metric.

5. Update di Driver App: order kembali ke flow normal — passcode per-order standar (bukan single passcode grup), dan tampil sebagai 1 card order tunggal (bukan multi-order dalam 1 card).

Isi Alasan Manual Saat Memilih "Lainnya"

User story: **As a** reserver, **I want** dapat mengisi alasan penolakan secara manual ketika memilih "Lainnya", **so that** alasan spesifik saya tetap tercatat meski tidak tercakup pilihan dropdown yang tersedia.

**Acceptance Criteria:**

1. Ketika dropdown alasan diisi dengan "Lainnya", sistem menampilkan field teks tambahan untuk diisi manual oleh tamu.

2. Field teks dibatasi maksimal 200 karakter — input berhenti otomatis (hard-stop) begitu mencapai karakter ke-200, tidak dapat mengetik lebih lanjut.

3. Field ini wajib diisi (tidak boleh kosong) ketika "Lainnya" dipilih — memperluas validasi tombol pada User Story 3: kedua tombol aksi ("Decline and Re-grouping" dan "Decline and Cancel Reservation") tetap disabled selama dropdown alasan belum dipilih ATAU (khusus ketika dropdown = "Lainnya") field teks manual masih kosong.

4. Isi teks manual tidak ditampilkan di mana pun pada Carpool Portal — cukup tercatat di audit trail, konsisten dengan pilihan alasan dropdown lainnya yang juga tidak disebut ditampilkan di Carpool Portal.

#### Matching & Dispatch (Carpool Portal)
Pembeda visual roster car sharing vs non-car sharing

User story: Sebagai dispatcher, saya ingin mengetahui kondisi timeline dari penggunaan unit yang sudah di dispatch berdasarkan jenis perjalanannya (car sharing / non-car sharing), sehingga saya tidak akan melihat timeline yang saling beririsan.

**Acceptance Criteria:**

- Ketika dispatcher membuka Order Management, terdapat kolom yang memberikan flag car sharing true/false, order type = oneway/roundtrip, dan destination = single destination / multi destination.

- Ketika dispatcher memilih satu order car-sharing, sistem baru menampilkan suggestion kandidat partner berdasarkan:

  - Pickup point dengan toleransi maksimal 50 meter dengan order user lainnya

  - Selisih waktu jemput ≤30 menit, dan trip type One-Way (single destination dan multiple destination).

  - Hanya order user yang sudah melewati status approved

- Jika terdapat kandidat, sistem menjalankan OSRM untuk menampilkan preview rute gabungan dari kandidat yang dipilih. OSRM hanya me-render/preview rute — tidak memiliki kapabilitas menentukan searah/tidak. Keputusan searah sepenuhnya ada di tangan dispatcher berdasarkan preview ini.

- Dispatcher menilai searah/tidaknya berdasarkan preview OSRM tersebut, lalu membuka link Google Maps yang sudah digenerate sistem untuk memverifikasi ulang secara visual sebelum memutuskan match.

- Sebelum digabungkan, sistem memvalidasi cap passenger di 3 titik: tampilan dispatcher (jumlah tiap booking), backend (memberikan peringatan kepada dispatcher, jika total passenger lebih dari 4), dan UI saat assign. Titik backend tetap berupa warning, bukan hard reject; dispatcher tetap bisa melanjutkan assign meski total >4. Ini keputusan sadar, bukan gap — belum ada mekanisme audit khusus untuk override ini.

- Jika seluruh validasi lolos, dispatcher meng-assign driver dan unit ke tiap order satu per satu. Sistem wajib memvalidasi (hard block) bahwa driver dan unit yang di-assign pada setiap order dalam grup yang sama identik dengan order pertama di grup tersebut — assign ditolak jika driver/unit berbeda dari order pertama di grup yang sama.

- Setelah trip selesai (`end_trip`), dispatcher dapat mengoreksi biaya segmen bila diperlukan, hingga batas X jam (sesuai konfigurasi per customer). Field config X jam ini terpisah dan independen dari X jam batas waktu konfirmasi keberangkatan di section "Reservasi Car Sharing (MyBB)" — keduanya bisa punya value berbeda per customer, bukan 1 field yang sama.

- Dispatcher tidak memiliki kewajiban review terlebih dahulu. Seluruh perubahan tercatat di audit trail.

Status Lifecycle Order di Order Management

User Story: Sebagai dispatcher, saya ingin status order car sharing di Order Management jelas menandai tahapannya (butuh dispatch / menunggu user / selesai), sehingga saya tahu order mana yang masih perlu tindakan.

Acceptance Criteria:

- Ketika reservasi user sudah berstatus Approve di myBB, order tersebut berstatus `Need to dispatch` dan berada di tab Need Action — berlaku untuk semua order, car sharing maupun non-car-sharing.

- Ketika dispatcher memilih order dengan car sharing = true, klik ikon "cari pasangan", dan meng-assign beberapa order menjadi 1 grup:

  - Order milik user yang perlu konfirmasi (jam dan/atau titik jemput berubah) → status `Menunggu konfirmasi user`, pindah dari tab Need Action ke In Progress.

  - Order milik user yang tidak perlu konfirmasi → status `assign`, pindah dari tab Need Action ke In Progress.

- Ketika user yang berstatus `Menunggu konfirmasi user` melakukan Confirm (manual atau via auto-confirm saat kena cutoff X jam) → status berubah menjadi `assign`, menyatu dengan order lain di grup yang sama yang sejak awal tidak perlu konfirmasi.

- Ketika user yang berstatus `Menunggu konfirmasi user` melakukan Decline:

  - Order tersebut kembali ke tab Need Action dengan status `Need to dispatch`.

  - Posisi order di antrian Need Action mengikuti waktu reservasi dibuat (created_time), bukan waktu status berubah.

  - Siklus decline → revert ini dapat berulang sampai user Confirm atau kena auto-confirm.

  - Sisa member grup yang sudah berstatus `assign` **tidak terpengaruh** — tetap jalan normal tanpa perlu re-assign.

- Order yang statusnya sudah `assign` tidak dapat ditambahkan member baru lagi.

- Order dengan status `Menunggu konfirmasi user` ke atas (sudah pernah di-assign ke grup) tidak muncul lagi di proses "cari pasangan" (candidate pool matching) — kecuali user decline dan status-nya kembali menjadi `Need to dispatch`.

Status “Awaiting Group Completion”

User story: 

Sebagai dispatcher, saya ingin melihat indikator status tambahan ketika sebuah order dalam grup car sharing sudah end_trip namun anggota grup lain belum, agar saya tidak keliru menganggap data biaya order tersebut sudah lengkap dan langsung menyelesaikan (Complete) reviewnya sebelum waktunya.

Acceptance Criteria

- Ditambahkan nilai status baru pada order car sharing: "Awaiting Group Completion", disisipkan pada lifecycle order di antara on_trip *dan* end_trip (... → on_trip → Awaiting Group Completion → end_trip → completed).

- Kondisi trigger: order individual berubah dari Awaiting Group Completion menjadi end_trip ketika semua order dalam group car sharing sudah selesai (Mendapat trigger dari DA end Trip pada keseluruhan trip car sharing)

- Order macet dalam grup: jika ada order yang tidak kunjung mencapai menggantung menyebabkan keselurhan trip car sharing tidak selesai (mis. driver lupa input, kendala teknis), tidak ada mekanisme override atau timeout otomatis terpisah untuk kasus ini — kapabilitas override manual pada poin sebelumnya (dispatcher tetap bisa end_trip order lain kapan saja) berlaku sebagai jalan keluarnya juga.

- Scope: status ini hanya berlaku untuk order car sharing. Order non-car-sharing tidak terpengaruh dan tetap mengikuti flow completion yang berlaku saat ini.

Cancel Per-Member Car Sharing (Pre-Trip)

User Story: Sebagai dispatcher, saya ingin bisa membatalkan order 1 member car-sharing tanpa mengganggu member lain dalam grup yang sama.

Acceptance Criteria:

- Order car-sharing tetap ditampilkan satu per satu (per user order) di tab In Progress meskipun sudah tergabung dalam 1 grup, sehingga dispatcher dapat melakukan cancel pada salah satu order tanpa mempengaruhi order lain di grup yang sama.

- **Batasan:** kapabilitas cancel ini hanya berlaku **sebelum trip dimulai** (order belum `on_trip`). Konsisten dengan rule di atas: satu booking dalam grup yang sedang mid-trip tetap tidak dapat dibatalkan.

- Ketika 1 member dibatalkan, order member car-sharing lain dalam grup yang sama tetap berjalan normal tanpa impact.

  - Ketika terdapat perubahan seperti ini, maka carpool portal perlu trigger informasi kepada DA (Driver App), sehingga Driver akan mendapatkan informasi terbaru terkait Rute dan Tamu

- Informasi yang ditampilkan ke Driver App dan myBB mengikuti status kelengkapan grup: selama masih ada member yang belum final (belum melakukan aksi confirm/reject/cancel), yang ditampilkan adalah **info placeholder**; setelah seluruh member sudah final, baru ditampilkan **info final**. Tidak ada notifikasi push eksplisit ke member lain terkait pembatalan ini.

Grouping & Reorder Rute Drop-off

User story: Sebagai dispatcher, saya ingin dapat menentukan dan mengurutkan rute drop-off antar member car-sharing dalam 1 grup, untuk memaksimalkan probabilitas rute searah

Acceptance criteria:

- Dispatcher dapat menentukan kombinasi member dalam 1 grup car sharing, dan mengurutkan rute perjalanan (titik jemput → drop-off 1 → drop-off berikutnya) dari masing-masing member.

- Urutan default mengikuti urutan dispatcher memilih/mencentang member — tidak ada algoritma otomatis (berdasarkan jam pickup maupun jarak) yang menentukan urutan awal.

  - Dispatcher yang melakukan assign order user dengan tipe multi-destination, maka urutannya akan berada pada urutan terakhir dan tidak dapat dipindahkan

  - Sehingga order multi-destination tidak akan diantarkan oleh driver, sebelum semua single-destination trip selesai.

- Ketika dispatcher mengubah urutan rute, dispatcher dapat trigger refresh OSRM sehingga preview rute OSRM diperbarui mengikuti urutan titik jemput – drop-off terbaru.

- Link Google Maps yang di-generate sistem selalu mengikuti urutan rute **terakhir** yang diubah oleh dispatcher.

- Saat dispatcher melakukan dispatch/assign pada order car sharing, kombinasi dan urutan rute terakhir yang dibuat dispatcher dikirimkan sebagai referensi perjalanan ke myBB dan Driver App.

- Sediakan tombol khusus untuk trigger ulang reload OSRM dan Google Maps link setiap kali urutan diubah dari default, sehingga rute yang diberikan ke dispatcher tetap ter-update.

Validasi same destination on each Car Sharing order

User story: Sebagai dispatcher, saya ingin sistem mencegah saya menggabungkan order car sharing yang destinasinya identik, agar saya tidak menghadapi kerumitan alokasi biaya tambahan (additional expenses) saat trip berjalan.

Acceptance Criteria:

- Sistem memvalidasi keunikan destination point antar order dalam kandidat grup car sharing, terpisah dari 3 kriteria suggestion yang sudah ada (pickup ≤50m, selisih waktu jemput ≤30 menit, trip type One-Way).

- Definisi "destinasi sama persis": dua titik dianggap sama jika DAN HANYA JIKA nama drop-off point identik DAN koordinat latitude/longitude identik (kedua kondisi harus terpenuhi bersamaan — bukan radius toleransi seperti pickup).

- Cakupan pengecekan — pairwise: validasi trigger begitu ada minimal 2 order manapun dalam kandidat grup yang destinasinya sama persis, walau anggota lain di grup destinasinya berbeda-beda.

- Order dengan multiple destination: perbandingan dilakukan berbasis irisan (intersection) seluruh titik drop-off dalam rute — bukan hanya titik akhir. Jika ada titik manapun pada rute order A yang identik dengan titik manapun pada rute order B, validasi tetap trigger, terlepas dari order tersebut single atau multiple destination.

- Titik validasi dalam flow: kandidat dengan destinasi sama tetap muncul di suggestion list (tidak difilter di awal) — validasi baru dieksekusi dan diblok pada saat dispatcher menekan tombol "Assign Car Sharing" (Greyyed out button).

- Sifat validasi — hard block total, tanpa override: ketika kondisi di atas terpenuhi, tombol "Assign Car Sharing" menjadi greyed out / disabled. Tidak ada jalur bypass bagi dispatcher untuk tetap melanjutkan penggabungan grup tersebut.

- Sistem menampilkan tooltip/pesan penjelas saat tombol di-grey, agar dispatcher memahami penyebabnya (copy pesan menyusul dari tim Design — belum final, konsisten dengan precedent tooltip risiko car sharing lain di dokumen ini).

- Validasi ini berjalan independen dan sebagai tambahan dari hard block yang sudah ada (konsistensi driver/unit per grup) — keduanya dapat aktif bersamaan pada tombol assign yang sama.

- Edge case: dispatcher yang terblokir kondisi ini perlu mengeluarkan salah satu order dari kandidat grup (assign terpisah/cari partner lain) agar sisa order dalam grup bisa dilanjutkan — tidak ada mekanisme split otomatis oleh sistem.

Filter Car Sharing vs Non-Car Sharing (Tab Need Action)

User story: Sebagai dispatcher, saya ingin dapat memfilter order car sharing vs non-car-sharing pada tab Need Action, supaya lebih mudah memproses masing-masing jenis order.

Acceptance criteria:

- Tersedia filter car sharing = true / car sharing = false pada tab Need Action.

- Filter car sharing = true: menampilkan order car sharing saja, urutan berdasarkan waktu reservasi dibuat (created_time) paling awal duluan.

-  Filter car sharing = false: menampilkan order non-car-sharing saja, urutan yang sama (created_time paling awal duluan).

- Dispatcher dapat mereset filter untuk kembali melihat semua order tanpa filter, urutan tetap berdasarkan created_time paling awal duluan.

- Kondisi default: tanpa filter (none), urutan berdasarkan created_time paling awal duluan.

Actual Trip Detail per Order (Order Detail Review)

User story: Sebagai dispatcher, saya ingin melihat detail waktu dan jarak aktual tiap order dalam grup car sharing, agar saya dapat mereview perjalanan yang sudah dilakukan driver dan tiap penumpang secara individual.

Acceptance criteria:

- Order Detail di Order Management menampilkan: Actual Pick Up Time, Actual Drop Off Time, Actual KM Start, Actual KM End, dan Jarak (KM) — field ini sudah ada untuk semua tipe order; berikut aturan pengisiannya khusus untuk order car sharing (karena 1 driver menjalankan beberapa order berurutan dalam 1 rangkaian trip).

- Informasi muncul begitu order dari user tersebut sudah selesai (`end_trip` untuk order itu sendiri) — tidak perlu menunggu seluruh order lain dalam grup yang sama selesai.

- **Definisi field, khusus konteks car sharing:**

  - **Actual Pick Up Time** — waktu ketika driver mulai berangkat MENUJU titik drop-off order tersebut, bukan waktu jemput fisik. Order pertama dalam urutan drop-off: nilainya = waktu jemput fisik grup. Order kedua dst: nilainya = Actual Drop Off Time dari order sebelumnya dalam urutan yang sama.

    - **(Catatan disambiguasi, penting):** Field ini sengaja berbeda dari "waktu & titik jemput" yang direferensikan di AC konfirmasi myBB (section "Reservasi Car Sharing (MyBB)") dan AC "Titik dan jam jemput sama untuk seluruh order dalam grup" (Driver App) — kedua AC itu soal jemput fisik yang SAMA untuk semua order dalam grup. "Actual Pick Up Time" di sini adalah nilai operasional per-order untuk review dispatcher, bukan pengganti konsep jemput bersama tersebut.

  - **Actual Drop Off Time** — waktu user sampai di tujuannya sendiri, bukan tujuan order lain dalam grup.

  - **Actual KM Start** — odometer saat driver mulai berangkat menuju drop-off order tersebut. Order pertama = KM start yang diinput driver di awal trip. Order berikutnya = Actual KM End dari order sebelumnya.

  - **Actual KM End** — odometer saat driver selesai mengantar user tersebut.

  - **Jarak (KM)** — Actual KM End − Actual KM Start. **(Klarifikasi 2026-08-23)** Murni info tampilan untuk dispatcher; tidak otomatis menjadi dasar hitung "Alokasi biaya segmen" (Definisi, Akronim, dan Singkatan) — alokasi biaya segmen tetap dihitung dengan mekanisme terpisah yang sudah ada di dokumen ini.

- Urutan drop-off yang jadi acuan field-field di atas mengikuti urutan rute yang di-set/diubah dispatcher (lihat AC "Grouping & Reorder Rute Drop-off" di atas) — bukan urutan booking dibuat atau urutan assign.

Single Passcode Entry untuk Grup Car Sharing

User story: Sebagai driver, saya ingin memasukkan passcode grup car sharing hanya sekali di awal trip, agar saya tidak perlu input berulang untuk tiap penumpang dalam 1 rangkaian perjalanan yang sama.

Acceptance Criteria:

- Begitu status order car sharing berubah menjadi `Ready to Pick Up` — status yang sama dengan yang dipakai pada section VoIP — sistem mengirimkan informasi passcode yang SAMA ke seluruh user dalam grup car sharing tersebut, sekali untuk seluruh grup (karena jemput fisik terjadi bersama, 1 event untuk semua member).

- Driver memasukkan passcode ini hanya pada order PERTAMA dalam urutan drop-off (mengikuti urutan rute yang di-set dispatcher, lihat AC "Grouping & Reorder Rute Drop-off" di atas) — sebagai bagian dari input "start order" (bersama KM start), sesuai flow existing.

- Untuk order kedua dan seterusnya dalam urutan drop-off yang sama, Driver App TIDAK menampilkan field input passcode maupun meminta validasi ulang. **(Klarifikasi 2026-08-23)** Ini murni penyesuaian tampilan (FE) — tidak ada perubahan pada logic validasi passcode di backend, karena order kedua dst memang tidak memiliki step validasi passcode terpisah.

Suggestion & Validasi Kandidat Partner Car Sharing

- **User story:** **As a** dispatcher, **I want** sistem memberikan suggestion kandidat partner yang searah, **so that** saya tidak perlu memeriksa secara manual satu per satu dari awal.

- **Acceptance Criteria:**

- Ketika dispatcher membuka Order Management, terdapat kolom yang memberikan flag car sharing true/false.

  - Ketika dalam 1 group car sharing terdapat multi destination, maka order dengan multi destination akan diantarkan pada urutan terakhir. Contoh: Order 1 (single destination), Order 2 (single destination), Order 3 (multi destination) → Order 3 akan selalu diantarkan terakhir, tidak dapat diantarkan pada urutan pertama atau ke-2.

- Ketika dispatcher memilih satu order car-sharing (selanjutnya disebut User Order Reference), sistem menampilkan suggestion kandidat partner berdasarkan: waktu pick up kandidat tidak boleh lebih awal dari waktu pick up User Order Reference, dan selisihnya ≤30 menit (inklusif) lebih lambat; pickup point kandidat dengan toleransi maksimal 50 meter dari pickup point User Order Reference; dan trip type One-Way (single destination dan multiple destination).

- Jika terdapat kandidat, sistem menjalankan OSRM lebih dahulu untuk memberikan preview dari total rute yang akan dilalui.

- Jika OSRM menunjukkan indikasi searah, dispatcher membuka link Google Maps yang sudah digenerate sistem untuk memverifikasi ulang secara visual.

- Sebelum digabungkan, sistem memvalidasi cap passenger di 3 titik: tampilan dispatcher (jumlah tiap booking), backend (memberikan peringatan kepada dispatcher jika total passenger lebih dari 4), dan UI saat assign.

- Jika seluruh validasi lolos, dispatcher meng-assign driver dan unit ke tiap order satu per satu.

- Setelah trip selesai (`end_trip`), dispatcher dapat mengoreksi biaya segmen bila diperlukan, hingga batas X jam (sesuai konfigurasi per customer). Dispatcher tidak memiliki kewajiban review terlebih dahulu. Seluruh perubahan tercatat di audit trail.

- Edge case:

  - Ketika trip sedang berjalan, satu booking dalam grup tidak dapat dibatalkan.

- Di luar scope fitur ini: auto dispatch.

Matching & Dispatch

User story:

As a dispatcher, I want tetap bisa men-dispatch order car sharing secara individual (termasuk lewat taxi transfer bila unit TFM benar-benar tidak tersedia), so that order tidak tertahan tanpa jalan keluar hanya karena belum/tidak ada pasangan yang cocok.

Acceptance criteria:

1. Order dengan car sharing = true, selama masih berstatus Need to Dispatch, menampilkan 3 action button: See Detail, Dispatch, Cari Pasangan.

   1. "Cari Pasangan" = flow existing (lihat "Suggestion & Validasi Kandidat Partner Car Sharing") 

   2. "Dispatch" = dispatcher meng-assign driver+unit TFM langsung ke order sebagai order tunggal, tanpa proses cari pasangan. Order kemudian di-treat sebagai order normal/non-car-sharing.

2. Di dalam alur "Dispatch": jika sistem mendeteksi no_cars_available (0 unit TFM tersedia — kondisi trigger yang sama dengan taxi transfer existing.

3. Baik lewat jalur "Dispatch" (unit TFM) maupun "Taxi Transfer", order yang tadinya car sharing = true dicatat sebagai non-car-sharing.

Penyeragaman Waktu & Lokasi Jemput dalam Grup Car Sharing User story: **As a** dispatcher, **I want** sistem memiliki aturan baku untuk menyeragamkan waktu dan titik jemput ketika saya menggabungkan reservasi user yang jam/lokasi jemputnya berbeda-beda namun masih dalam toleransi, **so that** grup car sharing yang saya bentuk selalu punya satu titik & waktu jemput yang jelas untuk dieksekusi driver, dan user yang terdampak mendapat kesempatan konfirmasi.

**Acceptance Criteria:**

1. Saat dispatcher melakukan dispatch/assign atas grup yang anggotanya memiliki  waktu pick up berbeda-beda, waktu pick up  seluruh  anggota  grup diseragamkan  menjadi waktu pick up User Order Reference.

2. Titik pick up seluruh anggota grup diseragamkan menjadi titik pick up User Order Reference.

3. Anggota grup (selain User Order Reference) yang jam dan/atau titik  jemputnya  berubah akibat penyeragaman ini masuk ke user confirmation flow  karena  perubahan waktu/titik jemput pada myBB.

4. User Order Reference sendiri tidak mengalami perubahan apa pun (waktu & lokasi  pick up-nya  adalah  standar  grup  itu  sendiri),  sehingga  statusnya  langsung  `assign` tanpa perlu konfirmasi.

5. Nilai hasil penyeragaman ini menjadi dasar bagi Driver App AC "Titik dan jam jemput sama untuk seluruh order dalam grup" (lihat "Eksekusi Trip & Cost Tagging (Driver App)").

6. Perubahan waktu/lokasi per member (nilai lama vs baru, member mana yang terdampak, waktu perubahan) tercatat di audit trail, konsisten dengan pola audit trail existing pada section Matching & Dispatch ini.

7. Jika anggota terdampak melakukan Decline atas perubahan ini, berlaku flow existing "Reject Grouping & Cancel Reservation" (Decline and Re-grouping / Decline and Cancel Reservation) — anggota grup lain yang sudah confirm/assign tidak terpengaruh.

Sinkronisasi Otomatis Perubahan Driver/Unit (PPK/MPK) ke Grup Car Sharing

User story: As a dispatcher, I want order car sharing yang sudah di-dispatch otomatis ter-update driver/unit-nya ketika terjadi PPK (Pengemudi Pengganti Kontrak) atau MPK (Mobil Pengganti Kontrak) di Operational Management Carpool Portal, so that seluruh anggota grup tetap konsisten menggunakan driver/unit yang sama dan valid.

Acceptance Criteria:

1. Trigger: perubahan driver (PPK) dan/atau unit (MPK) yang dilakukan di Operational Management Carpool Portal terhadap order car sharing yang sudah di-dispatch (status ≥ assign, sebelum on_trip).

2. Begitu trigger terjadi pada satu order dalam grup car sharing, sistem wajib otomatis menyebarkan (cascade) perubahan driver dan/atau unit tersebut ke seluruh order lain dalam grup yang sama — menjaga invariant "1 grup = 1 driver/unit" yang sudah berlaku di flow assign awal.

3. Batasan status: mekanisme ini hanya berlaku selama seluruh order dalam grup masih berstatus pre-trip (belum on_trip). Jika ada order dalam grup yang sudah on_trip, sinkronisasi otomatis ini tidak berlaku — di luar scope requirement ini.

4. Sistem tidak memvalidasi kapasitas unit pengganti (MPK) terhadap total passenger grup yang sedang berjalan — kesesuaian kapasitas menjadi tanggung jawab manual ops/dispatcher.

5. Seluruh perubahan (order mana saja yang ter-update, driver/unit lama vs baru, waktu perubahan, sumber trigger = Operational Management) wajib tercatat di audit trail Carpool Portal, meskipun aksi tidak dilakukan langsung oleh dispatcher Carpool Portal.

Update Informasi Driver/Unit Baru ke MyBB

User story: As a reserver, I want melihat informasi driver/unit terbaru di MyBB ketika terjadi PPK/MPK pada order car sharing saya, so that saya tahu siapa yang akan mengantar tanpa perlu melakukan aksi tambahan.

Acceptance criteria:

1. Begitu sinkronisasi PPK/MPK selesai diterapkan ke order (lihat User Story di atas), MyBB menampilkan info driver/unit terbaru untuk order tersebut.

2. Update ini berlaku untuk seluruh anggota grup yang ter-cascade, bukan hanya order yang jadi sumber trigger PPK/MPK.

Update Informasi Driver/Unit Baru ke Driver App User story: As a driver pengganti, I want menerima seluruh informasi order car sharing (rute, urutan drop-off, daftar penumpang) begitu saya ditugaskan menggantikan driver/unit sebelumnya, so that saya bisa langsung menjalankan trip tanpa informasi yang hilang.  Acceptance criteria:

1. Driver App milik driver pengganti menampilkan card order car sharing lengkap (seluruh order dalam grup, urutan drop-off, titik jemput/antar) begitu sinkronisasi PPK/MPK diterapkan — setara dengan tampilan yang diterima driver reguler saat assign awal.

2. Driver lama kehilangan akses ke card order tersebut begitu penggantian berlaku.

3. Passcode grup tidak perlu di-generate ulang — validasi passcode melekat ke order/grup, bukan ke identitas driver, sehingga tetap berlaku untuk driver pengganti.

4. Chat/call (VoIP) mengikuti AC existing yang sudah eksplisit meng-cover kasus ini: tamu tetap bisa chat/call driver pengganti; tamu tidak bisa lagi chat/call driver yang sudah digantikan (reuse mekanisme, tidak perlu requirement baru).

Atribusi Reimbursement & Timesheet untuk Order dengan Substitusi PPK/MPK

User story: As a dispatcher/finance, I want aturan atribusi reimbursement dan timesheet jelas ketika sebuah order car sharing dijalankan oleh driver/unit pengganti, so that laporan ke customer dan perhitungan timesheet tetap konsisten dengan kontrak yang berlaku.

Acceptance criteria:

1. Evidence/laporan expense trip tetap diatribusikan ke driver+unit kontrak asal (bukan driver/unit pengganti) — tetap tercatat via TFM sebagai bukti tagihan ke customer.

2. Driver pengganti (PPK) tidak menerima reimbursement melalui TFM untuk trip yang dijalankannya — kompensasi ke PPK ditangani di luar sistem TFM.

3. Entry timesheet bulanan untuk trip ini tetap muncul di bawah driver/unit kontrak asal (untuk kontinuitas billing per kontrak), namun kolom jam kerja (jam masuk/jam selesai beroperasi) dikosongkan untuk entry tersebut — jam kerja/utilisasi trip ini tidak dihitung ke siapa pun di dalam TFM.

Label "Booked" & Durasi Booking pada Roster

User story:  **As a** dispatcher, **I want** melihat label dan durasi booking yang jelas pada roster untuk tiap unit/vehicle, **so that** saya tahu unit mana yang sudah terpakai dan sampai kapan, tanpa perlu membuka detail tiap order satu per satu.

**Acceptance Criteria:**

1. Roster menampilkan label "Booked" pada 1 unit/vehicle begitu unit tersebut memiliki order berstatus `Menunggu``   ``konfirmasi``  user ` atau `assign` ke atas — berlaku sama untuk order car sharing maupun non-car-sharing.

2. Untuk order car sharing, durasi booking yang ditampilkan di roster = durasi individual terpanjang di antara reservasi asli tiap member dalam grup yang sudah di-assign dispatcher.

3. Untuk order non-car-sharing, durasi booking = waktu pickup + durasi booking sebagaimana tercatat pada reservasi yang dibuat user — murni berbasis data reservasi.

4. Jika durasi berubah akibat member car sharing melakukan cancel, durasi yang tampil di roster dihitung ulang berdasarkan durasi individual terpanjang dari member yang TERSISA di grup.

Validasi Data Reservasi Saat Proses Grouping Car Sharing

User story: **As a** dispatcher, **I want** diberi tahu jika reservasi yang sedang saya proses jadi tidak valid karena reserver mengubah datanya, **so that** saya tidak melanjutkan grouping/dispatch berdasarkan data yang sudah usang.

**Acceptance Criteria:**

1. Validasi dijalankan pada saat dispatcher menekan tombol final "Assign Car Sharing".

2. Perubahan apa pun pada data reservasi kandidat yang sedang diproses (field apa pun, termasuk cancel oleh reserver) sejak kandidat tersebut dipilih ke dalam grup, men-trigger validasi ini gagal.

3. Ketika validasi gagal, sistem menampilkan popup error generik (tanpa menyebut reservasi/order spesifik mana yang berubah) yang mengharuskan dispatcher melakukan refresh halaman sebelum bisa melanjutkan.

4. Setelah refresh, seluruh progress grouping (kandidat yang sudah dipilih, urutan rute yang sudah diatur) di-reset total — dispatcher memulai proses grouping dari awal dengan data reservasi terbaru.

5. Cakupan hanya untuk layar "cari pasangan"/"Buat grouping car sharing" (flow car sharing) — assign single order non-car-sharing tidak dicakup requirement ini.

Eksklusivitas Multi-Destination dalam Grup Car Sharing

User story:

As a dispatcher, I want sistem mencegah saya menggabungkan lebih dari 1 order multi-destination ke dalam satu grup car sharing, so that urutan drop-off tetap konsisten dengan aturan "multi-destination selalu di posisi terakhir" yang sudah ada.

Acceptance criteria:

1. Jika User Order Reference adalah order non-multi-destination, dan dispatcher memilih 1 order multi-destination dari suggestion list untuk digabungkan, maka seluruh order multi-destination LAIN yang tersisa di suggestion list otomatis menjadi disabled (tidak dapat dipilih).

2. Jika User Order Reference adalah order multi-destination, seluruh order multi-destination lain di suggestion list disabled sejak awal, sebelum dispatcher memilih kandidat apa pun.

3. Order yang disabled tetap tampil di suggestion list (tidak difilter/disembunyikan)

4. Order yang disabled menampilkan tooltip/pesan penjelas alasan (mis. "Grup ini sudah memiliki 1 order multi-destination")

5. Jika dispatcher membatalkan pilihan order multi-destination yang menyebabkan pembatasan ini (atau mengganti User Order Reference), order multi-destination lain yang sebelumnya disabled otomatis kembali enabled (live recompute, tanpa perlu refresh manual).

Batas Maksimal Penumpang per Grup Car Sharing (Hard Block) User story: As a dispatcher, I want sistem mencegah saya menggabungkan order yang akan membuat total penumpang 1 grup car sharing melebihi 7 orang, so that kapasitas kendaraan tidak pernah terlampaui.

Acceptance criteria:

1. Setiap kali dispatcher memilih 1 order dari suggestion list untuk ditambahkan ke grup, sistem menghitung total penumpang gabungan (User Order Reference + seluruh order yang sudah dipilih + order kandidat yang sedang dievaluasi).

2. Untuk setiap order yang tersisa di suggestion list (belum dipilih), sistem menghitung ulang: jika order tersebut ditambahkan, apakah total penumpang grup akan melebihi 7 orang?

3. Order yang perhitungannya menunjukkan potensi total lebih dari 7 orang menjadi disabled (tidak dapat dipilih). Tepat 7 orang masih diperbolehkan — block hanya berlaku mulai dari 8 orang ke atas.

4. Order yang disabled menampilkan tooltip/pesan penjelas alasan.

5. Jika dispatcher membatalkan pilihan yang menyebabkan total melebihi 7, order kandidat yang sebelumnya disabled otomatis kembali enabled (live recompute).

Re-dispatch Manual pada Order Car Sharing user story: **As a** dispatcher, **I want** dapat mengganti driver/unit pada order car sharing yang sudah di-dispatch melalui tools re-dispatch, **so that** saya bisa menyesuaikan penugasan tanpa membongkar ulang grup yang sudah terbentuk.

**Acceptance Criteria:**

1. Button "Re-dispatch" tersedia di 2 titik: (a) tab In Progress Order Management, pada baris masing-masing order tamu; (b) halaman Order Detail.

2. Button/aksi hanya tersedia untuk order berstatus pre-trip (sebelum `on_trip`). Begitu salah satu order dalam grup sudah `on_trip`, button untuk grup tersebut tidak lagi tersedia

3. Ketika button diklik pada order yang terafiliasi grup car sharing, sistem menampilkan popup "Konfirmasi Group Car Sharing" (bukan popup re-dispatch standar single-order).

4. Popup menampilkan read-only: 

   1. Daftar order yang terafiliasi dalam grup.

   2. Total titik trip (jumlah drop-off).

   3. Estimasi rute (preview existing grup, tidak digenerate ulang di titik ini).

   4. Jumlah total penumpang grup.

   5. Tempat & waktu penjemputan (nilai hasil penyeragaman grup — lihat "Penyeragaman Waktu & Lokasi Jemput dalam Grup Car Sharing").

5. Popup menyediakan dropdown Armada dan Nama Driver pengganti, difilter hanya menampilkan pasangan driver-unit yang sudah valid/terdaftar dan available.

6. Sistem tidak memvalidasi kapasitas armada baru terhadap total passenger grup

7. Ketika dispatcher konfirmasi setelah memilih armada & driver baru: 

   6. Re-dispatch berlaku untuk SELURUH order dalam grup sekaligus dalam 1 aksi — tidak bisa parsial.

   7. Proses transaksional all-or-nothing per request: kegagalan update pada 1 order mana pun → seluruh perubahan di-rollback, grup kembali ke driver/unit sebelumnya, sistem tampilkan error, dispatcher retry.

   8. Tidak ada locking antar-dispatcher. Kalau 2 dispatcher konfirmasi redispatch pada grup yang sama hampir bersamaan, perubahan yang diproses TERAKHIR secara kronologis menjadi state final — perubahan sebelumnya tertimpa tanpa notifikasi eksplisit ke dispatcher yang tertimpa. Kedua aksi tetap tercatat lengkap di audit trail (AC #14).

8. Hard block konsistensi driver/unit tetap ditegakkan across grup, menjaga invariant "1 grup = 1 driver/unit"

9. Notifikasi mengikuti mekanisme re-dispatch existing (non-car-sharing) apa adanya, tanpa copy khusus konteks grup: 

   9. Push myBB: "Unit perjalananmu telah diperbarui".

   10. Email event `redispatched` (email `planned` di-skip).

   11. Dikirim ke SETIAP anggota grup secara individual.

10. Passcode grup tidak digenerate ulang — tetap melekat ke order/grup, bukan ke identitas driver.

11. Driver pengganti menerima seluruh info order car sharing (rute, urutan drop-off, daftar penumpang) di Driver App, setara tampilan assign awal. Driver lama kehilangan akses ke card order begitu re-dispatch berlaku.

12. Seluruh perubahan (dispatcher pelaku, order ter-update, driver/unit lama-baru, waktu) tercatat di audit trail Carpool Portal.

13. Di luar scope: mid-trip emergency re-dispatch tetap didorong ke fase berikutnya; dampak ke corp-parent-dashboard/billing recap Finance ditangani manual/terpisah oleh Finance untuk rilis ini.

Atribusi Reimbursement & Timesheet untuk Order dengan Re-dispatch Manual User story: **As a** dispatcher/finance, **I want** aturan atribusi reimbursement dan timesheet jelas ketika order car sharing di-redispatch manual, **so that** laporan customer dan timesheet konsisten dengan driver yang benar-benar menjalankan trip.

**Acceptance Criteria:**

1. Evidence/expense trip diatribusikan ke driver/unit BARU — berbeda dari pola PPK/MPK di atas, karena manual re-dispatch bukan substitusi kontrak; driver lama sama sekali tidak menjalankan trip ini.

2. Entry timesheet bulanan untuk trip ini muncul di bawah driver/unit BARU.

3. Driver lama tidak mendapat kompensasi/timesheet apa pun via TFM untuk order yang di-redispatch darinya.

#### Eksekusi Trip & Cost Tagging (Driver App)
**User story:** Sebagai driver, saya ingin dapat menjalankan seluruh order car sharing dalam satu card, agar tidak perlu berpindah aplikasi untuk setiap penumpang.

**Acceptance Criteria:**

- **Before Trip**

  - Card order tampil satu untuk satu grup car sharing, terdiri dari beberapa order/reservasi saat detail dibuka.

  - DA menampilkan list urutan drop-off sesuai urutan yang di-set dispatcher; urutan otomatis menyesuaikan (auto-collapse) jika satu order dihapus dari grup sebelum trip mulai.

  - Setiap baris drop-off menampilkan **catatan (notes) milik reservasi tersebut** — beda dari pola existing yang cuma render 1 notes generik, di car sharing tiap reservasi bisa punya notes berbeda dan semuanya harus terlihat.

  - Passcode: satu passcode untuk seluruh grup, dikirim ke semua penumpang saat status "Ready to Pick Up". Diinput driver hanya di order pertama (bagian dari "start order"), tidak muncul lagi di order ke-2 dst. 

    - **Edge case:** jika grup menyusut jadi tinggal 1 reservasi, order kembali ke flow normal — passcode per-order, 1 card tunggal.

  - Chat/call: 1 room per reservasi (bukan group chat/call) — cross-reference ke AC VoIP Car Sharing yang sudah ada di PRD (driver kelola sampai 7 window, tidak ada broadcast).

- **Saat Menjalankan Order**

  - Driver menjalankan seluruh order dalam satu card (satu entry point).

  - Start order: input KM start + satu passcode grup.

  - Titik dan jam jemput sama untuk semua reservasi dalam grup (satu event pickup fisik).

  - Driver menjalankan drop-off pertama hingga terakhir, mengikuti pola tampilan mirip multi-destination existing (list + highlight + "Arahkan saya" + CTA "Menuju Lokasi Tujuan X").

  - Driver diperbolehkan menjalankan order car sharing pada periode overtime, pagi maupun malam, tanpa restriksi tambahan.

  - **Setiap sampai di titik drop-off satu reservasi: KM akhir WAJIB diinput** (ini beda dari perilaku multi-destination biasa — sengaja, karena tiap reservasi butuh jarak terpisah). Extra (biaya tambahan) di titik ini **opsional**.

  - Extra yang tidak sempat diinput di titik drop-off boleh diinput di **akhir trip** (setelah reservasi terakhir selesai), dengan **wajib dipetakan ke reservasi mana** biaya tersebut berlaku — mengakomodasi kasus driver buru-buru pindah ke lokasi berikutnya.

  - Field extra mengikuti pola existing yang sudah vehicle-type-aware: 

    - Kendaraan bensin: kategori flat Tol / Parkir / BBM Cash / BBM RFID / Lainnya.

    - Kendaraan listrik: section "Pembelian Bahan Bakar" (KM isi KWH, Total KWH, Bukti Struk, kalkulasi Biaya KWH + PPJ + Admin) terpisah dari Rincian Pengeluaran (Tol/Parkir/Lainnya).

    - **Untuk car sharing, atribut reservasi-tujuan pada tiap entry biaya ditentukan oleh konteks input-nya:** 

      - Entry yang diinput **langsung di titik drop-off** (saat/segera setelah reservasi itu selesai diantar) — otomatis ter-atribusi ke reservasi tersebut, **tidak perlu selector tambahan**.

      - Entry yang diinput **di akhir trip** (setelah driver menyelesaikan seluruh drop-off, deferred) — **wajib** ada selector untuk memilih reservasi mana yang dituju.

  - Saat driver lanjut ke destinasi berikutnya, tidak ada input tambahan yang diminta (selain KM & extra opsional di poin 11-12).

- **Saat Finish Order**

  - Menyelesaikan drop-off terakhir dalam grup = trigger sistem menutup status seluruh grup sekaligus (status "Awaiting Group Completion" → "end_trip" untuk keseluruhan grup).

Driver input semua expense yang belum di-assign dan memetakannya ke reservasi terkait.

- **Perhitungan KM per-reservasi**

  - KM dihitung riil per-segmen (A→B→C→D dihitung tiap ruas, bukan dibagi rata) — total tetap dijumlahkan dari tiap segmen.

  - *(Open item — masih perlu jawaban)*: relasi angka KM ini dengan "Alokasi biaya segmen" (split biaya ke tiap passenger) — apakah driver app cukup mencatat KM untuk reporting, atau juga jadi basis kalkulasi split biaya?

- **Edge Cases**

  - **No-show**: tidak ada fitur baru di DA. Driver telepon dispatcher, dispatcher cancel 1 reservasi via Carpool Portal (pakai kapabilitas "Cancel Per-Member Car Sharing (Pre-Trip)" yang sudah ada) — bukan membatalkan seluruh grup.

  - **Inap/luar kota**: atribut per-reservasi independen, bisa campur dalam satu grup, tidak ada aturan posisi drop-off khusus.

### VoIP
User story:

- Sebagai user, saya ingin berkomunikasi secara jelas dan mudah dengan driver, sehingga saya dapat memberi dan menerima informasi dari driver dengan baik

- Sebagai driver, saya ingin berkomunikasi secara jelas dan mudah dengan user/tamu, sehingga saya dapat memberi dan menerima informasi dari user/tamu dengan baik

- Sebagai driver, saya ingin membuka dan mengelola komunikasi dengan tiap user car sharing secara terpisah dalam satu tampilan, sehingga saya tidak perlu berpindah aplikasi atau bingung membedakan pesan/telepon dari penumpang yang berbeda.

Acceptance Criteria (General):

- Sediakan fitur chat dan call antara webview TFM dengan driver apps

- General requirements:

  - Menyiapkan log error dan monitoring terkait setiap ketika gagal create chat/call room

  - Make sure data driver dan requestor ter-enkripsi (nama dan nomor telepon)

  - Make sure ketika ada pergantian pengemudi, baik itu dari perubahan di kontrak maupun fitur pengganti, maka tamu tetap bisa chat/call driver.

    - Tamu sudah tidak dapat chat/call driver yang sudah digantikan

- Fitur chat:

  - Hanya order dengan status “Ready to pick up” saja yang dapat melakukan chat. Chat diberhentikan ketika status order sudah “End trip”

  - Driver dan requestor dapat memulai chat terlebih dahulu, ketika minimum status sudah terpenuhi

  - Driver dan requestor dapat mengirim image, ambil foto dan pesan suara

  - Tampilkan red dot di requestor dan driver ketika ada pesan masuk dan belum dibuka.

    - Tidak ada count di red dot, berapapun pesan yang belum dibaca akan menampilkan red dot

  - Sediakan button chat:

    - POV requestor

      - Hompage > order aktif

      - History > section “Active”

      - History > section “Active” > detail order

    - POV driver

      - Muncul button chat di widget order aktif 

      - Detail order

  - Provide pesan cepat di:

    - POV requestor

    - POV driver

- Fitur call:

  - Hanya order dengan status “Ready to pick up” saja yang dapat melakukan call. Call diberhentikan ketika status order sudah “End trip”

  - Driver dan requestor dapat memulai call terlebih dahulu, ketika minimum status sudah terpenuhi

  - Driver dan requestor dapat mengangkat call, dan diarahkan ke call room

  - Sediakan fitur loudspeaker dan mikrofon

  - Sediakan button call:

    - POV requestor

      - Hompage > order aktif

      - History > section “Active”

      - History > section “Active” > detail order

    - POV driver

      - Muncul button chat di widget order aktif 

      - Detail order

- Negative case

| **Case** | **Detail Case** | **Error Message** |
| :---: | :---: | :---: |
| 1 | Gagal create chat room dan call room | - Failed to get chat room, please try again- Failed to get call room, please try again |
| 2 | Device permission | Mengikuti sesuai wording yang ada di device user |
Notes:

- Tambahin scenario untuk retry create room ketika pertama kali gagal create room

  - Saat user klik button chat atau call

Kelola Komunikasi per User Secara Terpisah dalam Car Sharing User story: **As a** driver, **I want** membuka dan mengelola komunikasi dengan tiap user car sharing secara terpisah dalam satu tampilan, **so that** saya tidak perlu berpindah aplikasi atau bingung membedakan pesan/telepon dari penumpang yang berbeda.

Acceptance Criteria (Car sharing)

*Struktur & Kapasitas Room*

1. Dalam 1 room, maksimal hanya ada 1 driver dan 1 user — tidak ada room gabungan/grup untuk banyak user sekaligus.

2. 1 order dalam grup car sharing = 1 user unik = 1 pasangan room (chat + call) dengan driver. Tidak ada kasus 1 user memegang lebih dari 1 order dalam grup yang sama.

3. User yang dimaksud di setiap room adalah reserver/pemesan order tersebut. Kalau reserver tidak ikut naik, driver berkomunikasi dengan reserver, bukan dengan penumpang yang sebenarnya menunggu di titik jemput.

4. Driver dapat mengelola sampai 7 window aktif (chat + call room per user). Dalam kondisi normal, window aktif yang terpakai biasanya 4.

5. Driver memiliki 1 tampilan berisi daftar semua user yang bisa dihubungi dalam trip car sharing tersebut; untuk memulai chat/call, driver memilih user satu per satu — tidak ada broadcast/pesan massal ke semua user sekaligus.

6. User penerima hanya melihat 1 chat room dan 1 voice room miliknya sendiri dengan driver — tidak melihat ada user lain atau room lain dalam grup yang sama.

7. Edge case — gagal create sebagian room: kalau dari beberapa room yang dicoba dibuat bersamaan untuk 1 grup, sebagian berhasil dan sebagian gagal, maka partial success berlaku — room yang berhasil tetap berjalan normal, hanya room yang gagal yang di-retry (mengikuti pesan error existing di User Story 1).

*Siklus Buka/Tutup Room*

1. Trigger buka semua room dalam 1 grup car sharing adalah sama dengan definisi status `Ready to Pick Up` yang sudah dipakai VoIP non-car-sharing (current_time ≤ pickup_time).

2. Karena titik dan jam jemput sama untuk seluruh order dalam 1 grup, seluruh room dalam grup dibuka bersamaan pada 1 titik waktu yang sama — tidak dibuka satu-satu mengikuti urutan drop-off.

3. Setelah semua room terbuka, driver dapat membuka tiap window kapan saja untuk menghubungi atau menerima pesan/telepon dari user terkait, sesuai kebutuhan (tidak harus berurutan).

4. Trigger tutup 1 room adalah saat order milik user tersebut berstatus selesai — berlaku identik baik order selesai secara normal (drop-off tercapai) maupun ditandai selesai lewat swipe no-show. Tidak ada perbedaan perlakuan antara dua jalur ini.

5. Tidak ada notifikasi khusus ke user saat room-nya ditutup (termasuk untuk kasus no-show) — cukup room hilang dari daftar aktif.

*Penanganan Call Bersamaan*

1. Driver hanya bisa memiliki 1 call aktif dalam satu waktu, meski punya banyak window/room terbuka.

2. Kalau driver sedang dalam 1 call aktif dan menerima call masuk dari user lain (room berbeda), call baru tersebut tidak tersambung ke driver.

3. User yang call-nya tidak tersambung mendapat informasi bahwa driver sedang menghubungi user lain — tanpa menyebut identitas user lain tersebut (menjaga privasi antar-penumpang dalam 1 grup).

4. Constraint "1 aktif dalam satu waktu" ini khusus berlaku untuk call. Chat tetap bisa diterima dari semua room secara bersamaan tanpa hambatan apa pun.

### Utilization Dashboard 
#### Distribution of Trip Purpose
Dashboard ini menampilkan persebaran (distribusi) Trip Purpose dari reservasi completed yang dibuat oleh karyawan/requestor pada 1 customer, dalam bentuk pie chart. Tujuannya membantu tim internal (Super Admin/Admin) mengaudit reservasi yang selama ini dibuat karyawannya digunakan untuk keperluan perjalanan apa saja. Trip Purpose bersumber dari field "Tujuan perjalanan" yang diisi user (single-select) saat membuat reservasi di MyBB. Data bersumber dari database internal, update batch setiap 24 jam. Fitur ini murni untuk audit/monitoring penggunaan reservasi

Disajikan melalui QuickSight — diakses live hanya oleh Super Admin dan Admin, konsisten dengan pola akses seluruh sub-dashboard Utilization Dashboard lainnya. PIC Customer tidak memiliki akses live; menerima datanya lewat lampiran PDF pada email ringkasan bulanan.

User Story 1 — Super Admin Melihat Distribusi Trip Purpose Lintas Customer via QuickSight

**As a** Super Admin, **I want** melihat distribusi Trip Purpose dari reservasi completed pada customer dan branch manapun yang saya pilih melalui QuickSight, **so that** saya bisa mengaudit pola penggunaan reservasi di seluruh customer.

Acceptance criteria:

*Filter & Tampilan Dashboard*

1. Filter periode: start date & end date, format DD-MM-YYYY. Default = 30 hari terakhir. Lookback maksimal = 720 hari ke belakang dari hari ini.

2. Filter Customer: single-select, wajib dipilih sebelum data tampil. Dropdown mencakup seluruh customer yang ada di sistem, tanpa restriksi.

3. Filter Branch: cascading dari Customer terpilih (dropdown hanya berisi branch milik customer itu). Default = "Semua Branch" (data teragregasi seluruh branch). User bisa mempersempit ke 1 branch tertentu, dan bisa melepas pilihan tersebut kapan saja.

4. Data dihitung hanya dari reservasi berstatus completed.

*Definisi Data & Metric*

1. "Trip Purpose" = nilai field "Tujuan perjalanan" (single-select) saat reservasi dibuat.

2. Kategori yang muncul di pie chart bersifat dinamis, mengikuti nilai yang benar-benar ada di data customer terpilih (bukan daftar hardcode).

3. Semua kategori yang punya data tetap tampil sebagai slice terpisah, sekecil apa pun porsinya — tidak ada penggabungan otomatis ke "Lainnya".

4. Persentase = (completed order per Trip Purpose) / (total completed order pada filter aktif) × 100%, dibulatkan 1 angka desimal.

*Tampilan Pie Chart & Legend*

1. Slice pie chart diurutkan descending berdasarkan nilai (persentase/order count) — porsi terbesar ditampilkan pertama.

2. Legend menampilkan per Trip Purpose: nama, persentase, dan total order count.

*Tabel Pendukung*

1. Tabel merepresentasikan pie chart: kolom Nama Trip Purpose, Order Count, Persentase.

2. Default sorting tabel sama seperti pie chart/legend — descending.

3. Bisa di-export ke CSV/Excel.

*Validation Rules*

1. Start date tidak boleh > end date; end date tidak boleh melebihi hari ini.

2. Start date tidak boleh melewati batas 720 hari ke belakang.

3. Filter Customer wajib dipilih sebelum data tampil.

4. Kombinasi filter tanpa data → pesan "Tidak ada data pada periode ini".

User Story 2 — Admin Melihat Distribusi Trip Purpose pada Customer yang Dihandle via QuickSight

**As a** Admin, **I want** melihat distribusi Trip Purpose dari reservasi completed khusus pada customer yang saya handle melalui QuickSight, **so that** saya bisa mengevaluasi pola penggunaan reservasi pada customer yang menjadi tanggung jawab saya.

Acceptance Criteria: Mengikuti seluruh kelompok AC di User Story 1, dengan pembatasan: Filter Customer hanya berisi customer yang di-handle Admin tersebut; customer lain tidak muncul di list.

User Story 3 — PIC Customer Menerima Data Distribution of Trip Purpose Lewat Email Bulanan

**As a** PIC Customer, **I want** menerima ringkasan distribusi Trip Purpose perusahaan saya secara otomatis tiap bulan lewat email, **so that** saya bisa mengaudit reservasi yang dibuat karyawan saya tanpa perlu akses langsung ke QuickSight.

**Acceptance Criteria:**

1. PIC Customer tidak memiliki akses live/login ke QuickSight untuk metric ini — satu-satunya jalur adalah email bulanan.

2. Data Distribution of Trip Purpose pada customernya disertakan sebagai 1 lampiran PDF terpisah dalam email ringkasan utilisasi bulanan gabungan (bersama screenshot Top 10 User, Blocking User Dashboard, dan Vehicle and Driver Performance) — bukan screenshot QuickSight, karena PIC Customer tidak punya akses live ke dashboard ini.

3. Isi PDF: 1 pie chart company-level (gabungan semua branch) + 1 tabel dengan kolom tambahan "Branch" (baris = kombinasi Branch × Trip Purpose), supaya PIC Customer tetap bisa melihat branch mana yang jadi concern walau tanpa filter interaktif.

4. Email otomatis dikirim 1 bulan sekali lewat fitur native scheduled-email QuickSight, tanggal 1 tiap bulan pagi hari (jam pasti menyesuaikan granularitas scheduler QuickSight).

5. Periode data: kalender bulan sebelumnya penuh.

6. Recipient: email akun PIC Customer yang sudah terdaftar/login saat ini — otomatis, tidak ada konfigurasi recipient tambahan.

7. Bahasa: Bahasa Indonesia.

8. Isolasi data: konten yang dikirim ke 1 customer wajib hanya berisi data customer tsb.

9. Edge case — customer tidak punya data sama sekali di bulan tsb: PDF tetap disertakan dengan keterangan eksplisit "Tidak ada data pada periode ini" pada bagian yang kosong.

10. Edge case — PIC Customer belum ter-mapping ke akun manapun, atau belum ada akun PIC Customer sama sekali: email bulanan tidak terkirim untuk customer itu.

#### Top 10 User
Dashboard yang menampilkan 10 karyawan/requestor (user) dengan penggunaan reservasi tertinggi pada 1 customer, berdasarkan parameter yang dipilih (jumlah order, total KM, atau total jam perjalanan) dalam periode waktu tertentu. Digunakan untuk mengevaluasi pola pemakaian layanan per user di level customer. Disajikan melalui QuickSight — diakses live oleh Super Admin (semua customer) dan Admin (customer yang dihandle). PIC Customer tidak memiliki akses live ke QuickSight; menerima datanya lewat email ringkasan bulanan (lihat User Story 3). Data bersumber dari database internal (basis J-Log/reservation record), update setiap 24 jam.

User Story 1 — Super Admin Melihat Top 10 User Lintas Customer via QuickSight

**As a** Super Admin, **I want** melihat top 10 user dengan penggunaan reservasi tertinggi di customer manapun melalui QuickSight, **so that** saya bisa mengevaluasi transaksi user di seluruh customer yang ada.

Acceptance Criteria

*Filter &* *Tampilan*

1. Dropdown pemilihan customer menampilkan seluruh daftar customer yang ada di sistem, tanpa restriksi. Data yang tampil tetap hanya untuk 1 customer per waktu (tidak ada agregasi cross-customer).

2. Filter periode: start date & end date, format DD-MM-YYYY. Default = 30 hari terakhir.

3. Filter parameter: pilih salah satu dari KM, Jam, atau Order. Parameter terpilih menentukan nama & nilai kolom di tabel, dan dasar pengurutan (descending berdasarkan nilai tertinggi). Default = Order.

4. Tabel menampilkan 3 kolom: Nomor (ranking), Nama User, Nilai (sesuai parameter terpilih), diurutkan descending.

   1. Edge case: jika user aktif pada customer tsb kurang dari 10 orang, tabel menampilkan sejumlah yang tersedia saja (tidak dipaksa 10 baris).

   2. Aturan tie-break kalau dua atau lebih user punya nilai sama persis, urutkan berdasarkan nama alfabetis terlebih dahulu.

5. Klik 1 baris user menampilkan grafik trend: sumbu X = waktu (granularitas adaptif mengikuti panjang periode filter), sumbu Y = nilai parameter yang sama dengan yang aktif dipilih di filter tabel.

   3. `D`ata yang dapat diakses maksimal 720 hari terakhir — perlu konfirmasi tim data dan developer.

   4. Grafik hanya menampilkan parameter yang sedang aktif dipilih, bukan ketiga parameter sekaligus.

*Definisi* *Data & Metric*

1. "User" = karyawan/requestor pihak customer yang submit reservasi melalui MyBB. Tidak termasuk Super Admin, Admin, atau PIC Customer.

2. "Frekuensi order" dihitung hanya dari reservasi berstatus completed/selesai perjalanan. Reservasi yang di-cancel atau belum berjalan tidak dihitung.

3. "Total KM" dan "Total waktu (jam)" diambil dari data aktual J-Log (realisasi trip), bukan estimasi saat reservasi dibuat.

   1. Edge case: order yang di-cancel atau belum selesai tidak berkontribusi ke metric apa pun.

4. `D`ata update setiap 24 jam — perlu label "data per [tanggal update terakhir]" di QuickSight supaya user tidak salah kira data real-time.

*Validation Rules*

1. Start date tidak boleh lebih besar dari end date.

2. Filter periode wajib terisi penuh (start & end date) sebelum tabel menampilkan data.

3. Jika kombinasi customer + periode tidak menghasilkan data (0 user), tabel menampilkan pesan "Tidak ada data".

User Story 2 — Admin Melihat Top 10 User pada Customer yang Dihandle via QuickSight **As a** Admin, **I want** melihat top 10 user dengan penggunaan reservasi tertinggi khusus pada customer yang saya handle melalui QuickSight, **so that** saya bisa mengevaluasi transaksi yang menjadi tanggung jawab saya.

Acceptance criteria: *Filter & Tampilan*

1. Dropdown pemilihan customer hanya menampilkan customer yang dia handle; customer lain tidak muncul di list sama sekali.

   1. Edge case: jika Admin tidak menghandle customer manapun, dropdown kosong dan dashboard tidak menampilkan tabel data.

   2. Perubahan assignment customer pada Admin (ditambah/dicabut) ter-reflect otomatis di dropdown mengikuti data master assignment terkini, tanpa perlu proses tambahan.

2. Filter periode, filter parameter, tampilan tabel, dan klik-row untuk trend chart — sama seperti User Story 1.

*Definisi Data & Metric* — sama seperti User Story 1.

*Validation Rules* — sama seperti User Story 1.

User Story 3 — PIC Customer Menerima Data Top 10 User Lewat Email Bulanan **As a** PIC Customer, **I want** menerima ringkasan top 10 user perusahaan saya secara otomatis tiap bulan lewat email, **so that** saya tetap bisa memantau pola pemakaian karyawan saya tanpa perlu akses langsung ke QuickSight.

**Acceptance Criteria:**

1. PIC Customer tidak memiliki akses live/login ke QuickSight untuk metric ini — satu-satunya jalur adalah email bulanan.

2. Data Top 10 User pada customernya disertakan sebagai 1 screenshot terpisah dari QuickSight, sebagai bagian dari 1 email ringkasan utilisasi bulanan gabungan (bersama Blocking User Dashboard & Vehicle and Driver Performance, plus lampiran PDF Distribution of Trip Purpose).

3. Email otomatis dikirim 1 bulan sekali lewat fitur native scheduled-email QuickSight, tanggal 1 tiap bulan pagi hari (jam pasti menyesuaikan granularitas scheduler QuickSight).

4. Periode data: kalender bulan sebelumnya penuh (mis. email 1 September berisi data 1–31 Agustus).

5. Recipient: email akun PIC Customer yang sudah terdaftar/login saat ini — otomatis, tidak ada konfigurasi recipient tambahan.

6. Bahasa: Bahasa Indonesia.

7. Isolasi data: konten yang dikirim ke 1 customer wajib hanya berisi data customer tsb — tidak boleh ada data customer lain, dalam kondisi apa pun.

8. Edge case — customer tidak punya data Top 10 User sama sekali di bulan tsb: bagian ini di email tetap tampil dengan keterangan eksplisit "Tidak ada data pada periode ini", bukan gambar kosong tanpa keterangan.

9. Edge case — PIC Customer belum ter-mapping ke akun manapun, atau belum ada akun PIC Customer sama sekali untuk customer tsb: email bulanan tidak terkirim untuk customer itu.

#### Blocking user Dashboard
Dashboard read-only untuk memantau perilaku blocking unit — kondisi di mana 1 user (karyawan/requestor dari pihak customer) melakukan reservasi 1 unit kendaraan kontrak Carpooling/TFM dengan durasi ≥7 jam dan jarak tempuh ≤26KM dalam 1 order. Tujuannya membantu Super Admin dan Admin mengevaluasi user yang menahan unit tanpa penggunaan yang proporsional, sehingga unit dapat terdistribusi lebih efisien ke user lain pada customer yang sama. Disajikan melalui QuickSight — diakses live oleh Super Admin (semua customer) dan Admin (customer yang dihandle). PIC Customer tidak memiliki akses live; menerima datanya lewat email ringkasan bulanan (lihat User Story 3). Data bersumber dari internal database, refresh batch harian, ditampilkan dalam 3 layer tampilan: grafik trend agregat → tabel ringkasan per user → drill-down ke level order. Tidak ada aksi lanjutan (release/notifikasi) dari dashboard ini — murni monitoring, dan tidak ada fitur export di rilis ini.

User Story 1 — Super Admin Melihat Trend Blocking Unit di Semua Customer via QuickSight **As a** Super Admin, **I want** melihat trend dan detail blocking unit di semua customer melalui QuickSight, **so that** saya bisa mengidentifikasi pola blocking unit secara menyeluruh untuk mendukung keputusan distribusi unit lintas customer.

**Acceptance Criteria:** *Validation Rules*

1. Order dikategorikan sebagai blocking unit jika dan hanya jika dua kondisi terpenuhi bersamaan (AND): durasi order ≥7 jam, DAN jarak tempuh order ≤26KM.

2. Threshold ini fixed/hardcoded — tidak configurable dari UI.

3. 1 order = 1 activity blocking unit; tidak ada agregasi lintas-order dalam satu hari menjadi 1 activity.

*Workflow /* *Struktur* *Tampilan*

1. User memilih filter periode (start date–end date) dan customer (dapat memilih customer apa saja dari seluruh daftar customer di sistem, tanpa restriksi).

2. Sistem menampilkan grafik trend: sumbu X = periode, sumbu Y = frekuensi order yang terkategori blocking unit. Granularity sumbu X menyesuaikan otomatis panjang periode yang difilter.

3. Di bawah grafik, tabel ringkasan per user menampilkan kolom: Nama user, Branch, Cost center, Customer, Frekuensi blocking unit dalam periode terpilih. Default sort: frekuensi descending.

4. User dapat drill-down 1 baris user untuk melihat detail per order: Order ID, Start date & end date, Jarak tempuh, Waktu yang digunakan dalam jam.

5. Data refresh via batch harian; data yang ditampilkan adalah data hingga H-1. 

*Filter*

1. 2 filter: periode (start date + end date) dan customer.

2. Tidak ada filter tambahan untuk branch, cost center, atau nama user — kolom-kolom itu bersifat display saja di tabel.

*Edge* *Cases*

1. Customer terpilih tidak memiliki data blocking unit sama sekali di periode terpilih → tampilkan pesan empty-state eksplisit ("Tidak ada data blocking unit pada periode ini").

2. Order dengan data jarak/durasi tidak lengkap, maka tidak akan di consider pada data ini

User Story 2 — Admin Melihat Trend Blocking Unit pada Customer yang Dihandle via QuickSight **As a** Admin, **I want** melihat trend dan detail blocking unit khusus pada customer yang saya handle melalui QuickSight, **so that** saya bisa menindaklanjuti user yang menahan unit tanpa penggunaan proporsional pada customer yang menjadi tanggung jawab saya.

**Acceptance Criteria:**

1. Filter customer hanya dapat memilih dari daftar customer yang di-handle (assign) ke Admin tersebut.

2. Validation Rules, Workflow, Filter (kecuali cakupan customer), dan Edge Cases — sama seperti User Story 1.

User Story 3 — PIC Customer Menerima Data Blocking User Dashboard Lewat Email Bulanan **As a** PIC Customer, **I want** menerima ringkasan trend blocking unit perusahaan saya secara otomatis tiap bulan lewat email, **so that** saya bisa mengevaluasi karyawan saya yang menahan unit terlalu lama tanpa perlu akses langsung ke QuickSight.

**Acceptance Criteria:**

1. PIC Customer tidak memiliki akses live/login ke QuickSight untuk metric ini — satu-satunya jalur adalah email bulanan.

2. Data Blocking User Dashboard pada customernya disertakan sebagai 1 screenshot terpisah dari QuickSight, sebagai bagian dari 1 email ringkasan utilisasi bulanan gabungan (bersama Top 10 User & Vehicle and Driver Performance, plus lampiran PDF Distribution of Trip Purpose).

3. Email otomatis dikirim 1 bulan sekali lewat fitur native scheduled-email QuickSight, tanggal 1 tiap bulan pagi hari (jam pasti menyesuaikan granularitas scheduler QuickSight).

4. Periode data: kalender bulan sebelumnya penuh.

5. Recipient: email akun PIC Customer yang sudah terdaftar/login saat ini — otomatis, tidak ada konfigurasi recipient tambahan.

6. Bahasa: Bahasa Indonesia.

7. Isolasi data: konten yang dikirim ke 1 customer wajib hanya berisi data customer tsb.

8. Edge case — customer tidak punya data blocking unit sama sekali di bulan tsb: bagian ini di email tetap tampil dengan keterangan eksplisit "Tidak ada data pada periode ini".

9. Edge case — PIC Customer belum ter-mapping ke akun manapun, atau belum ada akun PIC Customer sama sekali: email bulanan tidak terkirim untuk customer itu.

#### Vehicle and Driver performance
Fitur ini menampilkan rata-rata penggunaan unit kendaraan atau rata-rata aktivitas driver pada suatu customer dalam periode waktu tertentu, dalam bentuk tabel yang menunjukkan Rata-rata KM tempuh dan Rata-rata jumlah order yang telah selesai (completed). Rata-rata dihitung dengan membagi total KM (atau total order selesai) dalam periode terpilih dengan jumlah hari kalender pada periode tersebut (end date − start date + 1). Data bersumber dari database internal dan diperbarui setiap 24 jam.

Fitur ini digunakan sebagai dasar refleksi apakah utilisasi unit/driver customer sudah optimal atau masih kurang dalam periode yang dipilih. Disajikan melalui QuickSight — diakses live oleh Super Admin (seluruh customer) dan Admin (customer yang dihandle), keduanya wajib memilih 1 customer terlebih dahulu melalui dropdown sebelum tabel data ditampilkan. PIC Customer tidak memiliki akses live; menerima hasil refleksi ini lewat email ringkasan bulanan (lihat User Story 3).

User Story 1 — Super Admin Melihat Rata-Rata KM & Order Lintas Customer via QuickSight **As a** Super Admin, **I want** melihat rata-rata KM dan rata-rata order dari unit/driver pada customer manapun yang saya pilih melalui QuickSight, **so that** saya dapat memantau utilisasi layanan carpooling secara menyeluruh di semua customer.

**Acceptance Criteria:**

*Validation Rules*

1. Start date tidak boleh lebih besar dari end date.

2. End date tidak boleh melebihi tanggal hari ini.

3. Start date tidak boleh melewati batas retensi data historis — `[Open question: nilai "x hari" belum ditentukan]`.

4. Filter parameter (Driver/Unit) wajib dipilih salah satu; default = Unit.

5. Wajib memilih 1 customer dari dropdown (seluruh customer di sistem, tanpa restriksi) sebelum tabel dapat menampilkan data; sebelum customer dipilih, tabel dalam kondisi kosong/placeholder.

6. Order yang dihitung dalam Rata-rata Order hanya order berstatus completed/selesai.

7. Denominator rata-rata = jumlah hari kalender pada rentang periode terpilih (end date − start date + 1).

*Workflow*

1. User membuka halaman/dashboard Vehicle and Driver Performance di QuickSight.

2. User memilih 1 customer dari dropdown daftar customer.

3. Sistem menampilkan tabel dengan default periode 30 hari terakhir dan default parameter Unit.

4. User dapat mengubah filter periode dan/atau filter parameter (Driver/Unit).

5. Setelah filter diterapkan, sistem menampilkan: Nomor (urut), Nomor Polisi (jika parameter = Unit) atau Nama Driver (jika parameter = Driver), Rata-rata KM, Rata-rata Order.

6. User dapat mengklik header kolom Rata-rata KM atau Rata-rata Order untuk mengurutkan ascending/descending. Kolom Nomor Polisi/Nama Driver diurutkan alfabetis.

User Story 2 — Admin Melihat Rata-Rata KM & Order pada Customer yang Dihandle via QuickSight **As a** Admin, **I want** melihat rata-rata KM dan rata-rata order dari unit/driver pada customer-customer yang saya handle melalui QuickSight, **so that** saya dapat mengevaluasi penggunaan layanan carpooling untuk customer di bawah tanggung jawab saya.

**Acceptance Criteria:** Mengikuti Validation Rules dan Workflow di User Story 1, dengan pembatasan: dropdown customer hanya berisi customer yang di-handle Admin tersebut.

User Story 3 — PIC Customer Menerima Data Vehicle and Driver Performance Lewat Email Bulanan **As a** PIC Customer, **I want** menerima ringkasan rata-rata KM dan order dari unit/driver perusahaan saya secara otomatis tiap bulan lewat email, **so that** saya dapat merefleksikan apakah penggunaan layanan carpooling di perusahaan saya sudah cukup atau masih kurang optimal, tanpa perlu akses langsung ke QuickSight.

**Acceptance Criteria:**

1. PIC Customer tidak memiliki akses live/login ke QuickSight untuk metric ini — satu-satunya jalur adalah email bulanan.

2. Data Vehicle and Driver Performance pada customernya disertakan sebagai 2 screenshot terpisah dari QuickSight — 1 untuk parameter Unit, 1 untuk parameter Driver — sebagai bagian dari 1 email ringkasan utilisasi bulanan gabungan (bersama Top 10 User & Blocking User Dashboard, plus lampiran PDF Distribution of Trip Purpose).

3. Email otomatis dikirim 1 bulan sekali lewat fitur native scheduled-email QuickSight, tanggal 1 tiap bulan pagi hari (jam pasti menyesuaikan granularitas scheduler QuickSight).

4. Periode data: kalender bulan sebelumnya penuh.

5. Recipient: email akun PIC Customer yang sudah terdaftar/login saat ini — otomatis, tidak ada konfigurasi recipient tambahan.

6. Bahasa: Bahasa Indonesia.

7. Isolasi data: konten yang dikirim ke 1 customer wajib hanya berisi data customer tsb.

8. Edge case — customer tidak punya data sama sekali di bulan tsb: bagian ini di email tetap tampil dengan keterangan eksplisit "Tidak ada data pada periode ini" (berlaku untuk kedua screenshot Unit & Driver).

9. Edge case — PIC Customer belum ter-mapping ke akun manapun, atau belum ada akun PIC Customer sama sekali: email bulanan tidak terkirim untuk customer itu.
### Payslip PKWT Driver
User story: Sebagai driver, saya ingin mengetahui seberapa besar pendapatan dan komisi yang saya dapatkan selama periode tertentu

Notes: 

- Saat ini baru tersedia endpoint untuk LPPO, mitra belum ada.

- Menggunakan flow existing driver dedicated untuk bisa view payslip

To-be:

![](data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAi4AAADDCAYAAAClD5qqAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAACnaSURBVHhe7d0FmBzF1oDhCkGDE9ydBHfn4m7B3f3+uLu7u13cLu7u7hAIHggQIHiQECCEEH6+ylRuZ9gkm5Du6c587/PMs7uzm81sd1fVqVOnetr06tWrf5AkSaqAFLi0GfClJElSeY1S+yhJklR6Bi6SJKkyDFwkSVJlGLhIkqTKMHCRJEmVYeAiSZIqw8BFkiRVhoGLJEmqDAMXSZJUGQYukiSpMgxcJElSZRi4SJKkyjBwkSRJlWHgIkmSKsPARZIkVYaBiyRJqgwDF0mSVBkGLpIkqTIMXCRJUmUYuEiSpMowcJEkSZVh4CJJkirDwEWSJFWGgYskSaoMAxdJklQZBi6SJKkyDFwkSVJlGLhIkqTKMHCRJEmVYeAiSZIqw8BFkiRVhoGLJEmqDAMXSZJUGW169erVn48DvqyG/v37hz/++KP2VXNq27ZtGGUU40613p9//hnbDo9mRZvh0aZNpbo85YixpJnbBEYdddRKtYlKBC49e/YM7777bnj55ZfD66+/Hn766aemD1zofMcYY4ww55xzhvnnnz/MNddcYcopp6x9Vwrh559/Dh999FF46aWXQpcuXUKPHj1iuyGAaVZ0zgT9M800U5hnnnnCAgssEKabbrow+uij135CIzMClM8//3xgm3jvvffCb7/91tRtAownE088cZh33nljm5htttnCeOONV/tu+ZQycOFC6tq1awxU7r777vDWW2/F5+l0GKxHG220pp450cj69esXH3369ImNkeMw1VRThU6dOoWFFlooBjTjjDNO7V+oGaRO+ZVXXglPPvlkeOihh0Lfvn3j9xiYeTBo82g2aWDiGBG80cf8/vvv8TnayRprrBEWWWSRsOCCC8YOvBn7lZHVjz/+GF577bXYLm6++ebw3XffxedpB2OOOWYcR8g4oNnOezYLS1/Bg+d40B5WXXXVGMjMMMMMcdwti9IELulgde7cOZxwwgnh448/jpkVLqgOHTqEFVZYISy11FKhXbt28YLjAuOCazYcI2QvNrJQd911V3jjjTfCr7/+GhsjQcwuu+wSL7zUKDXy+vrrr8NJJ50UZ5LffPNNfI4M3BJLLBFWW221MMkkk8R2kwL+ZpT6GNoNQf8nn3wS282LL74Ys7oclymmmCK2mZ122ikGNAYw1cR5Jji98sorw6233hqzjZzzcccdN2ba1l577Tiu0Ddm20QzBi7pQUBPkPfII4/Eic8HH3wQ28oEE0wQM5SHHHJI6NixY/x3jT5OpQhcOGik7C655JJw7733DlwC+de//hXWXXfd0L59+9pPqiUcPy4kghYyVA8//HCcXRD4LbnkkmG77baL0XMzzrRHdgy4t9xyS7jooovCL7/8Eqaffvp4ztdcc824fMh1ka4PDYrjkj4+++yz4b777gvPP/98zFpNOumkMfDnOI499tjx51QNBChPPPFEOPfcc8M777wTJppoorDwwguH5ZdfPqy00kox82h7GDLaBO2ADNUzzzwTjyPB3QYbbBA233zzuLzayGPY8MCFA3TTTTeFM844I3z//fdxje2oo44K00wzTcyuaNiRhfnqq6/C8ccfHyNnUnxbbbVV2GOPPZp2tj0yevvtt8Nee+0VMwfMig477LCw2GKLhfHHH9/zPByYcRII3nbbbeHiiy+OgSD1Y6eddlqYfPLJaz+lMqOu64gjjggPPvhgHFvWWWedGICmjKMBy7BjAvzmm2/GcZmVELKShx9+eFh22WVrP1G8hgYuHJCzzz47XH311bFjIJLjwVKH/jnSfHfccUe49NJLY9qPmTgXH8tIqi4G2DvvvDOcfPLJMcu28sorh3322SdmCfTPMeB9+OGH4fTTT48zd2bsxx13XFx2MyAsL/q4fffdN2bv55577rDjjjvGLItGjL9ihXDZZZeF66+/PiYZdtttt7Dttts2JMHQsMCF2cz2228fi6amnXbamNabeeaZa9/ViEQx2n777RdTfhQesrQw2WST1b6rKiFoOeecc+KyKjPIU045JSy33HLWMeWAGgnqIwhaxhprrNhHseSqciHQ7NatW9hiiy1iX0eh9dFHH+0SXw441tRUkr3/9ttvYz0YNalFF+62Peigg47462OhgUvv3r3jQPrcc8/FOhbSsm7lzQ+d7lprrRUvNIqfWT4izUehmqqDTuOqq64KF1xwQcxQkq2kYN0sQD4IBqm1Y2JFDQzr/Uyu2GHhkkN5kB3bddddYxZg5513jkumbm/PB9c9fc8yyywTb1Hy+OOPx3Fl8cUXL3TyVHjGhc6X6mTWkSkeZOZY5v3iIxO2f9Kob7/99tgZU4xowW51sOxH22G3y4033hjrwBxAi/Hoo4/GeiImAWQsXW4tB2pa2HFK0LLnnnuGHXbYwT6tIOxkZKmIe0Vx7FlBKao/KjTjQs3FNddcEzMsFOHykUJCFYMGzbICxZzcI+fLL7+MGS8bevlRFEfQAgrZyQQYtBSH3VrUujz22GMx4F9llVW8T1KDUW5AnQUZl2222SbsvvvuZh8LxFIcdV9PP/10bBNkI9k2XUS/VNhZJtPC/SUuvPDCmGGhKtmgpXg0bKruybiQeaGgjXOj8iLgP/DAA8Nnn30WZzbsHFKx6Iw33HDDuDuPbaL0Y9QbqXFeeOGFWG7AgEnNhYF88dgWzVjOhhpqwNhwU4TCAheWKRgwucENkfHss89e+46KxkyR4jUyLdxoq6iLTcOOoJIsJUXs3IOCwdMOujE47ptttlmscWFXF9vR1RhkjQniJ5xwwnD++efHe3+pMbhTO/0Sk+CzzjqrkIC+sMCFbYWkWfkjafxqLHZHsGbP/V64eZnKh6CFQJ/7HNFBE/C7rNdYbDlnJxfb0Gk/Zl0agzIDdn3tvffe1hs1GH3SAQccEJeJrr322oFv0ZOnQgIXsi0sSxAVsxbpjLEc2JHCuv1TTz0V9+irXGgnrB+zhr/00kvHmb4ai3PCpgLunfPpp5/Gu1S71FostjzTZxFEUqOnxqMEgeJcghgmWnkH9IUELlR8s52Qe4d4H4TyIEJmZwpvaMl7eahcqG1h3ZiBkWyL92opj9VXXz120ryvi4FLsRhL2FhAgbQ3XSwPbnBK3SqrKxRO56mQwIWtz6RWufWyd8UtD2aPrEnykfojO+By4c3/unfvHm/y5H2OyoX3vqGT5r2N0rtMK3/0Uccee2zM3rNMpPLgbRV4by+2SdMu8pR74EKj5h06udkZdzRUuXAzoVlmmSW+s3TeUbJajw6amzuBmz2pXAhaUidN21ExuGfIDz/8EFZccUUnwSXEchGZYd4aIM+JcO6BC+vzrEkyQ/FuhuXUqVOneJHxxmQqBwoP33///fjmie7AK6e0yYD3AjNbmT+OMbWSWHTRRT3mJcRbynTo0CF06dIljvt5yT1woX4CvOmVyol1Yoqr2HKrcuCOoCwTcZMn31eqnKaeeurQvn372G4cRItBvSQzevosN3mUU8eOHWNxLu8flZfcAxdePIOiW9bKicZP/QRpV2b5dsDlwBIrKXFmMNxmXuVDcS7ZMLas9+zZs/as8tKvX794E1PuQzXrrLPWnlWZMJ6kc1PZwIVBkDdgInAh5a1y4i66vDU5AyWdgxqPeqM+ffrE2Yv3bikvgn5ml2THlK++ffvGLei8EzH3NVI5kYVkzGfnV15yD1zofOl4fV+P8mJGz4Vm4FIezOIZENmurvIi4Id3n84ffRPtgr7Kesnyok1wjnr37p1bBj/3pSJS3qSPiJJVTqwZc6FRV8G9Q9R46VykgVHlRNuhf2OZVfliECTrYm1LuTHWc444V3nJPXBJTHeXHzMaa1zKg8bve7CUW+rXvPV//uibnFiVH5PgvIPLwgIXB8TycyYjDR/bjlScwgIXSZKkf8rARZIkVYaBiyRJqgwDF0mSVBkGLpIkqTIMXCRJUmUYuEiSpMowcJEkSZVh4CJJkirDwEWSJFWGgYskSaoMAxdJklQZBi6SJKkyDFwkSVJlGLhIkqTKMHCRJEmVYeAiSZIqw8BFkiRVhoGLJEmqDAMXSZJUGQYukiSpMtr06tWrPx8HfDli9e/fP+y1117hiSeeCP/9739Dx44da99pnJ49e4Zbb701/PDDD+HLL78Mo402Wph00knDOOOME5Zaaqkw66yzhrZt29Z++n9++umncMstt8SPyXzzzReWXHLJ2leD+u6778Jtt90Wfv3119ozA7Rp0yb+fv7PVVddNYw55pjxuUb67bffwsorrxzatWsXbrzxxngs1FhPP/102H777cMJJ5wQ1llnndqzjfXss8+Gzp07hz///LP2zN9NO+20Yc011wwPP/xweO+992rPDt3ss88elltuufg5v/+tt94KTz75ZGxHtFmuyYknnjiMO+64YaWVVgpTTTVVw9sNzjzzzHDhhReG008/Pay22mq1Z5WH77//Pqy44orxWnj00UfDKKO0bt7do0ePcMcdd8TxKIvrh98x3njjheWXXz72yTw3pOuKa/Ohhx4aeG3z9fjjjx+23HLLVl+PL774Yny0Fr9/8803j5/fcMMN4dtvv42fDw7X4Ywzzhg/f/7558PLL78cPwevce211w5TTz117ZlBff3113EMyKKtrbXWWi2Oiy157rnnwk477RT/n6OPPrrVx2VYNE3gwgVGR/jvf/87/PHHH7VnB8WJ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dvEP6d27d+1ZlU2fPn1iYDnhhBPGQFONN95448VO+osvvqg9ozL6+eefYyc90UQT1Z5RXmgP4447rhPhkvvll1/iORp77LFzCzJzD1xo0AQu33//fe1Zlc3nn38efv3113iuDFzKgQ56jDHGCF27do3tR+X09ddfxwF1qqmmqj2jvJDVmm666eLy6Q8//FB7VmXTs2fPGFhOOumktWdGvNyXiqaZZprY8TI4EoWpfHr06BGzLqT26ITVeKONNloYf/zxY8aFGYzKh875vffei9kxspXKF21i4oknju2hW7dutWdVNt27d48fp5122vgxD7mPUnPOOWcMWN566y3XJkuIc/Ljjz/G4HLGGWesPatGY4l16qmnjksR33zzTe1ZlQnZFiZks802WxxUlS8mVQTzTLI+++yz2rMqE8b6N954I44rM888c+3ZES/3wIXUHksQr776aixkU7kQsNx2223xQlt11VVrz6rRyH4xIBJUMqtX+dx6663x42abbRY/Kn8rrrjiwMFR5fPtt9+Gd955J8w999zVXipid0SnTp3CV199FZ544onasyoLiqZfe+21MPnkk+d6oWnYEEguvvjiMdh/6qmnas+qDBg4qQm7/vrrwwQTTBCWWWaZ2neUt/nnnz9mI5lseauA8rn55ptjRmzjjTeOW9fzUkhBw4YbbhgDmPPOOy82eJXHscceGwfJI444ovaMymLRRReN68T3339/LHhTebz00ktxw8EiiyxiQXuB6Kt222230Ldv33DFFVfUnlWjEczTR91yyy1hkkkmCf/6179q38lHIYELFfcLL7xw+PDDD0OXLl1qz6rRKPx89tlnw5RTThlTeyoXgv1tt902FiNeeOGF7i4qkQceeCBmw5ZbbrlcZ5b6uzXXXDOMM8444brrrvM+RyVBQPnyyy/HlRWCeTKReSokcKFwbbXVVosppGuvvbb2rBrt7rvvjmuSK6ywQu4XmoYds5iVV145TD/99DHr8sknn9S+o0Z6//33w3333RcnZMsvv3ztWRWFmkmW5yiOtvygHOirLr/88rh8t+666+YezBcSuIDApWPHjuGhhx6KjZ4/VI1DVf7ZZ58dbxJE6tVt0OXDLIZOevXVV487i66++mpvvNVgzPD32GOPmG057rjjYvtRsRgUd9xxx9hnHX300S6jNhiZ4EsuuSTWSjLRYok7b4WNVtw86NRTT4378I8//vi4bGTwUjyOOTtV9tprrzgIci642ZnKa6uttopBP8Wg99xzT+1ZFY1Akp1EZL7IUi600ELxORVv1llnDYceemjsyw466CB3rDbQm2++GS6++OJYj8e5KGISXOg0e4YZZggbbLBBnD2efvrpcelIxSJwufLKK+N2QrY/L7vssrXvqKwILE866aR4o7OTTz45dhQqFu2GejAmXyyrkqW0tqWx1lhjjbjz7umnn47ZSBWPAvUjjzwy7k7dcsstw2STTVb7Tr7a/hUhsZ2kkGkDsxNuSPfll1/G4jZmLlQfe/OmYtD5srOLQk/uaEwnzA2dVH4MlhTrUuvCjpall17ac1egzp07h9133z3uIKINzT777LXvqFHI4s8zzzwxC/b888/HNjLHHHOYBSsICYi99947LhFtv/32YZtttilsh12hgQu42Nhh9Prrr8fCKrZHs6Mlz3eS1IB3saUK/5xzzgnt27ePWwl9f5XqIP1K0E97eeaZZ8KTTz4Z2xHnUvlh/Z7sJEurzC733HPPmKl0cCwH3mqBIJ6NBrQJZvwsqypfBC1HHXVUvMcU7YEloiLH8MIDF/AHkuKjQyDzQhBDQQ9b3OwQRiyyLGynJZ132WWXxcCRpSJu7++xrhbO14ILLhiDl0cffTR21Cy/srbsuczHXXfdFfbdd9/Qq1evWAi6/vrru0RUMhSwzzXXXPEeIrQJ6l4YT2gTtosR76OPPopLpS+88EJcruMeYIzdRWpI4AL+UOorKNIlanv44YdDhw4d4s1rvKHTiMFskXoI0nk0aAra2LI200wz2aArirax2GKLxcHzueeeizv0eBdp3lqDpSSNGNyP4qyzzgpnnnlmPK4ELwQt9k3lQ1/G+3otscQSMRvJeMJt53mvHIIa+7oRgwkw4zS76j799NOw3nrrhcMPP7whmzva/DWT4K5WDTuzFPXceOONsZMAt3Q+5JBDcn2DpmbAnSX333//2JA5xptvvnnYYYcdvK3/SIIdYdS6sHTBDJNglA6F93LR8GNJlWXUG264IXbOBPsnnnhiXH5wACw3ssvcVJONHywdUfPCzeoOPvhgz90/wHGljoWaSG4gy0SJY8otThpV4tHwwAUcGGaP5557blw+Yj2fdTPSULzRHFkYDR0RMRkWdj9QZc87C88yyyxho402Cptssokp7pEQhe5nnHFGeOSRR2KASh3M1ltvHQdcghnP+dARrPBGll27dg3nn39+DFiYqRMEkmnxdgHVwk3QuK/IHXfcET7++ON4Lrfbbrsw77zzxuJdBl4DmaHjXl8ffPBBuOmmm2I9Kn3JfPPNFyfEjQ7kSxG4JAy8zCIp+uHt4knLct8X7hxKJoYIj9oMAhuCnWa9+Pjbwd9PSpudJgQrrD1yN0m2mbNT65hjjom7tmi4Gnkx8NLBEMA8/vjjsYNhsGX5iABmnXXWiQXwXBPN3G6Q/v5U5MxSW7du3UKPHj3izeU4dtyygeCPnXcGftXEeeau4A8++GC8USAZSm4WyJvJEtBz5136RsYXNHubAKUF9CO33357zKx07949FqTTv7B768ADD4y76cqwkaZUgUvCMgcDMe8ASsTMweTgcXFRXErETFDTjJ1KusiYVXCc0r1weJ6OloGK90/hbqtcYM3cIJsN1wCDMNk2asfIvjFAcw3w4Hqg/TRrnQbHh36EtsNxSW2JJQU6ZB6bbrppmGKKKWw3IxGWUskaUExKVo3JXkL9Em2CsaSIG6eVDW2AgCW1iew4S80pYwrv9EympUz9RikDl4QDSvqbyJm0FVEgS0p8znPNevtzGhj38OCiWmCBBeIdPClOY2ssz1tA2NzojAhomS2RSXj33XfjG6C9/fbb4bvvvotLiM0qzbrZhUK7IYNLoMK2WjprA5aRFxO9v8a7mJXmHmK0iVdeeWVgti0Fss2GTCxZeepK2Y1FAJ/Gk3bt2pUyoCt14CJJkpTVfLkxSZJUWQYukiSpMgxcJElSZRi4SJKkyjBwkSRJlWHgIkmSKsPARZIkVYaBiyRJqgwDF0mSVBkGLpIkqTIMXCRJUmUYuEiSpMowcJEkSZVh4CJJkirDwEWSJFWGgYskSaoMAxdJklQZBi6SJKkyDFwkSVJlGLhIkqTKMHCRJEmVYeAiSZIqw8BFkiRVhoGLJEmqDAMXSZJUGQYukiSpMgxcJElSZRi4SJKkyjBwkSRJlWHgIkmSKsPARZIkVYaBiyRJqgwDF0mSVBkGLpIkqTIMXCRJUmUYuEiSpMowcJEkSZVh4CJJkirDwEWSJFWGgYskSaoMAxdJklQZBi6SJKkyDFwkSVJlGLhIkqTKMHCRJEmVYeAiSZIqw8BFkiRVhoGLJEmqDAMXSZJUGQYukiSpIkL4f8/WRqfl9c/wAAAAAElFTkSuQmCC)

Get detail payslip: [https://api-corptimesheet.bluebird.id/mobile/lppo/v1/payslip?period=202603](https://api-corptimesheet.bluebird.id/mobile/lppo/v1/payslip?period=202603)

Download payslip: [https://api-corptimesheet.bluebird.id/mobile/lppo/v1/download-payslip?period=202603](https://api-corptimesheet.bluebird.id/mobile/lppo/v1/download-payslip?period=202603) 

Endpoint SAP: [http://dev-sap-inbound.internal.bluebird.id/SapOutsource/ZintReadOsPayslip/L110/202305](http://dev-sap-inbound.internal.bluebird.id/SapOutsource/ZintReadOsPayslip/L110/202305) 

**Acceptance criteria:**

**Part driver apps**

- Sediakan menu “Payslip” yang dapat digunakan driver untuk melihat payslip

- Sediakan bulan dan tahun untuk driver dapat memilih payslip mana yang akan dilihat

  - Hanya kombiniasi bulan dan tahun yang sudah ada payslip-nya saja yang dapat diklik oleh pengemudi

  - Buat disable untuk kombinasi bulan dan tahun yang belum ada payslipnya

- Driver dengan NIP L only untuk saat ini

- Data yang perlu dikeluarkan adalah:



| **No** | **Nama Kolom Webview** | **Nama Kolom Response** |
| :---: | :---: | :---: |
| 1 | Nama | driver_name |
|  | NIP | driver_nip |
|  | Perusahaan | customer_name |
|  | NPWP | npwp |
|  | Rekening penerimaan gaji | bank_code and bank_acc |
|  | Tanggal transfer | tgl_trf |
|  | Total penerimaan | Amount total di pay_gross |
|  | Total potongan | Amount total di pay_deduct |
| **Detail penerimaan** |  |  |
|  | Gaji pokok | Amount_type: “Basic Pay” |
|  | Retro gaji |  |
|  | Overtime | Amount_type: “Over Time” |
|  | Insentif makan |  |
|  | Insentif kehadiran |  |
| **Detail potongan** |  |  |
|  | BPJS jaminan pensiun | Amount_type: “BPJJP” |
|  | BPJS jaminan hari tua | Amount_type: “BPJHT” |
|  | BPJS kesehatan | Amount_type: “BPJKS” |
|  | PPH 21 | Amount_type: “PPH21” |
|  | Iuran SPPBG | Amount_type: “SPPBG” |
|  | Asuransi | Amount_type: “ASRNS” |
|  | Tabungan purnabakti | Amount_type: “TPB” |
|  | Paguyuban | Amount_type: “PGYGB” |
Respon dari SAP:

`{`

`    "code": 200,`

`    "message": "OK",`

`    "zsospyrheader": {`

`        "docnr": "00005632",`

`        "docyear": "2026",`

`        "tglPrc": "20260525",`

`        "nama": "DENI SUPRIANTO",`

`        "bukrs": "LPPO",`

`        "butxt": "PT Layanan Pusaka Prima",`

`        "pool": "PB",`

`        "namap": "Pekan Baru",`

`        "area": "PKU",`

`        "areaDescr": "PEKANBARU",`

`        "bnkacc": "251810012947",`

`        "bankl": "OCBC NISP",`

`        "npwp": "668737496086007",`

`        "waers": "IDR",`

`        "amtGross": 5817327,`

`        "amtDeduc": -201928,`

`        "amtNett": 5615399,`

`        "tglTrf": "00000000"`

`    },`

`    "zsospyrgross": [`

`        {`

`            "docnr": "00005632",`

`            "docyear": "2026",`

`            "seq": 1,`

`            "wagtp": "BASIC",`

`            "wagtx": "Basic Pay",`

`            "waers": "IDR",`

`            "amount": 3998179`

`        },`

`        {`

`            "docnr": "00005632",`

`            "docyear": "2026",`

`            "seq": 2,`

`            "wagtp": "OVRTM",`

`            "wagtx": "Over Time",`

`            "waers": "IDR",`

`            "amount": 1074664`

`        },`

`        {`

`            "docnr": "00005632",`

`            "docyear": "2026",`

`            "seq": 3,`

`            "wagtp": "EXTLK",`

`            "wagtx": "Extra Luar Kota",`

`            "waers": "IDR",`

`            "amount": 100000`

`        },`

`        {`

`            "docnr": "00005632",`

`            "docyear": "2026",`

`            "seq": 4,`

`            "wagtp": "ADJBS",`

`            "wagtx": "Adjustment Basic Pay",`

`            "waers": "IDR",`

`            "amount": 644484`

`        }`

`    ],`

`    "zsospyrdeduc": [`

`        {`

`            "docnr": "00005632",`

`            "docyear": "2026",`

`            "seq": 1,`

`            "wagtp": "BPJHT",`

`            "wagtx": "BPJS Jaminan Hari Tua",`

`            "waers": "IDR",`

`            "amount": -79964`

`        },`

`        {`

`            "docnr": "00005632",`

`            "docyear": "2026",`

`            "seq": 2,`

`            "wagtp": "BPJJP",`

`            "wagtx": "BPJS Jaminan Pensiun",`

`            "waers": "IDR",`

`            "amount": -39982`

`        },`

`        {`

`            "docnr": "00005632",`

`            "docyear": "2026",`

`            "seq": 3,`

`            "wagtp": "BPJKS",`

`            "wagtx": "BPJS Kesehatan",`

`            "waers": "IDR",`

`            "amount": -39982`

`        },`

`        {`

`            "docnr": "00005632",`

`            "docyear": "2026",`

`            "seq": 4,`

`            "wagtp": "PPH21",`

`            "wagtx": "PPH 21",`

`            "waers": "IDR",`

`            "amount": 0`

`        },`

`        {`

`            "docnr": "00005632",`

`            "docyear": "2026",`

`            "seq": 5,`

`            "wagtp": "SPPBG",`

`            "wagtx": "Serikat Pekerja BBG",`

`            "waers": "IDR",`

`            "amount": -5250`

`        },`

`        {`

`            "docnr": "00005632",`

`            "docyear": "2026",`

`            "seq": 6,`

`            "wagtp": "TPB",`

`            "wagtx": "Tabungan Purna Bakti",`

`            "waers": "IDR",`

`            "amount": -21000`

`        },`

`        {`

`            "docnr": "00005632",`

`            "docyear": "2026",`

`            "seq": 7,`

`            "wagtp": "ASRNS",`

`            "wagtx": "Asuransi",`

`            "waers": "IDR",`

`            "amount": -3150`

`        },`

`        {`

`            "docnr": "00005632",`

`            "docyear": "2026",`

`            "seq": 8,`

`            "wagtp": "PGYGB",`

`            "wagtx": "Paguyuban Golden Bird",`

`            "waers": "IDR",`

`            "amount": -12600`

`        }`

`    ]`

`}`
### Feature lainnya
Terdapat beberapa feature yang perlu dilakukan improvement dalam kurun waktu yang sama pada TFM 2.0

1. Penyesuaian date range pada flow PPK di Operational Management

   1. User story: **As a** dispatcher **I want to** merubah status driver kontrak menjadi digantikan oleh driver PPK secara sementara dengan rentang waktu yang lebar, **So that** saya tidak perlu merubah data driver secara mendadak

   2. Acceptance criteria:

      1. **GIVEN** Pengemudi Pengganti Kontrak (PPK) and Mobil Pengganti Kontrak (MPK) flow on Order management

      2. **WHEN** Dispatcher ****ingin memberikan penyesuaian PPK and/or MPK

      3. **THEN** Dispatcher dapat menyesuaikan PPK and MPK for 1 next day (D+1)

2. Driver dan Unit available sebelum waktu reservasi selesai/belum available walaupun waktu reservasi telah selesai

   3. User story: **As a** dispatcher, **I want** driver-unit dapat berubah menjadi available setelah driver melakukan finish trip, dan sebaliknya driver-unit tetap dalam status occupied atau tidak tersedia setelah waktu reservasi selesai sebelum driver menekan finish order/end trip, so that saya dapat melakukan penyesuaian secepatnya jika terdapat reservasi yang perlu di dispatch.

   4. Acceptance criteria:

      4. Auto-release to Available on End Trip

         1. Swipe "End Trip" hanya dianggap final di destinasi yang secara struktur merupakan destinasi terakhir (urutan destinasi ditetapkan saat booking).

         2. Order → status end_trip; status driver-unit → Available; Booking terkait → ditutup secara langsung dan permanen, tanpa jalur undo/reopen — termasuk untuk kasus salah swipe.

         3. Known gap, sengaja tidak dicakup: Jika driver tidak swipe End Trip (lupa/error aplikasi/tidak ada sinyal), tidak ada auto-timeout release di level sistem — driver tetap wajib mencari cara untuk melakukan swipe.

      5. Dispatcher menemukan unit yang tersedia

         4. Daftar Order Management/dispatch memberi penanda pada driver-unit yang tersedia karena early release dengan label "Selesai lebih cepat dari durasi booking." → placeholder teks dan lokasi.

         5. Label otomatis hilang setelah unit tersebut di-assign ke order baru.

      6. Dispatcher melakukan dispatch unit dengan awareness

         6. Ketika dispatcher mencoba melakukan dispatch pada unit yang (a) sudah memiliki order lain yang akan dimulai dalam [{X}] menit, dan/atau (b) roster/shift driver akan berakhir dalam [{X}] menit, sistem menampilkan label soft-warning saat aksi dispatch dilakukan.

         7. Nilai [{X}] menit dikonfigurasi oleh BE.

         8. Jika order yang selesai lebih cepat dari durasi booking memiliki order lain kurang dari [{X}] menit, maka jangan tampilkan label "Selesai lebih cepat dari durasi booking".

      7. Dispatcher tidak dapat melakukan dispatch pada unit yang melebihi durasi booking

         9. Ketika unit masih digunakan (running), tetapi sudah melewati durasi booking, dispatcher tidak dapat melakukan dispatch unit tersebut.

         10. Dispatcher hanya dapat melakukan dispatch pada unit yang sudah berstatus "end trip".
## Appendix
**Scope:**

1. Dashboard

   1. Apakah POV customer atau POV dispatcher?

      1. Kalau customer apakah mau ditampilin di e-billing

   2. Data apa aja yang mau ditampilin?

   3. Ada di ITRF listnya

2. Car sharing

   4. My BlueBird (user Journey)

      2. **1. Buka form reservasi, input**

         1. pickup, destination, tanggal, durasi, depart time (one-way/roundtrip), catatan pengemudi (opsional), dan Total Passenger

      3. **2. Isi field "Total Passenger"**

         2. Diisi manual oleh user. Max value **configurable by BE**.

         3. **Definisi:** **Total Passenger termasuk reserver sendiri.** Jadi isi 1 = reserver solo, isi 2 = reserver + 1 additional passenger.

         4. Kalau user isi **≥3, opsi car sharing tidak bisa dipakai** untuk booking ini.

            1. -- notes: maksimal 4 passenger setelah

         5. **Implikasi:** agar tetap eligible car sharing, reserver hanya bisa membawa maksimum **1 additional passenger** sendiri (Total Passenger ≤2) — sisa slot sampai grup penuh di 3 orang diisi lewat proses matching dengan reserver lain, bukan lewat 1 booking.

      4. **Centang checkbox "Car Sharing"** 

         6. Muncul tooltip informasi risiko perjalanan car sharing (copy belum final, need to discuss with designer).

         7. Perlu diperhatikan posisinya agar user aware --> note

      5. **Pilih trip type**

         8. hanya One-Way + Single Trip yang eligible untuk car sharing.

         9. Tipe perjalanan selain One way dan single trip, tetap bisa dilakukan berdasarkan action dari dispatcher, tetapi akan ada validasi untuk meyakinkan dispatcher untuk melihat perjalanan.

      6. **Lanjut ke halaman Cost Center** 

         10. Pilih cost center → reserve the trip.

      7. **Reservasi masuk "Daftar Pengajuan**"

         11. Status awal: `find partner` — dispatcher mencari peer & rute searah; driver+unit belum di-assign.

      8. **(Menunggu) — dispatcher mencari & assign match** 

         12. Begitu peer ketemu dan driver+unit di-assign → status naik ke `confirmation`.

      9. **User menerima Push Notification** 

         13. Hanya dikirim ke user yang **jam pickup-nya berubah** (selalu ke waktu lebih pagi, toleransi maks 30 menit dari waktu pickup paling awal di grup). 

         14. User klik notif → redirect ke **Detail Perjalanan**, Terdapat informasi: 

             2. Reservation ID

             3. label status

             4. waktu perjalanan

             5. nama penumpang

             6. data partner perjalanan (nama, divisi, departemen)

             7. rute keseluruhan

             8. box Confirm/Decline.

      10. **User take action**

          15. **Confirm** → status `confirm`, kembali ke homepage.

          16. **Decline** → status balik ke `find partner` (bukan status terminal), kembali ke homepage.

          17. **Timeout** (x jam sebelum keberangkatan, BE-configurable) → **Ketika user terkena Timeout, maka reservasi otomatis ter-konfirmasi**

      11. **Edit/Cancel window (sebelum locked)**

          18. Config approval = True → tombol Edit/Cancel hilang setelah status `approved`.

          19. Config approval = False → tombol hilang setelah dispatcher assign driver+unit.

          20. Halaman Edit bisa ubah: pickup, destination, trip time/type, opsi car sharing, catatan pengemudi, Total Passenger.

      12. User reminder untuk perjalanan – Need to put on our notes on next development (menunggu feedback dari mas gun)

          21. Ketika waktu perjalanan user sudah kurang dari “x” jam, maka akan ada push notification sebagai reminder bahwa user memiliki perjalanan yang aktif

          22. Ketika pushNotification di klik oleh user, maka user akan redirect ke halaman detail perjalanan

      13. **Known limitation (accepted MVP)** Setelah locked (post-approval / post-assign), **tidak ada jalur cancel manual** — satu-satunya keluar adalah timeout otomatis.

      14. Dispatcher dapat merubah status order per order id

  1. Carpool Portal (Order Management)

     1. **Dispatcher buka Order Management** 

        1. Tampilan hanya **membedakan order car-sharing vs non-car-sharing** — tidak ada grouping otomatis di layar ini.

     2. **Dispatcher pilih 1 order (car-sharing) terlebih dahulu** 

        2. Baru setelah itu sistem memunculkan **suggestion** kandidat partner untuk order tersebut.

     3. **Sistem menjalankan OSRM sebagai pre-judge**

        3. Dispatcher dapat memilih urutan drop off point dari user car sharing, berdasarkan urutan user yang dipilih terlebih dahulu.

        4. OSRM (internal) menghasilkan preview/pre-check otomatis apakah rute kandidat searah atau tidak berdasarkan urutan user yang dipilih terlebih dahulu oleh dispatcher.

     4. **Dispatcher finalisasi manual via Google Maps**

        5. Kalau OSRM mengindikasikan searah, dispatcher membuka **Google Maps URL** yang sudah digenerate sistem untuk mengonfirmasi visual apakah benar searah.

     5. **Dispatcher validasi cap passenger**

        6. Cek jumlah passenger tiap booking sebelum digabung — total gabungan grup **maks 3**, wajib juga tervalidasi di backend (hard reject) dan di UI assign. Tiga titik validasi, bukan satu.

     6. **Dispatcher assign N booking ke 1 driver+unit dalam satu aksi**

        7. Butuh endpoint baru/extend di sisi backend (tracked terpisah, tidak dibahas ulang di sini).

     7. **Status naik** 

        8. Booking → `planned`; Order → `assigned`; masuk gate baru `confirmation` (menunggu konfirmasi user, lihat Journey 1 langkah 8–9).

     8. **Trip berjalan** Driver eksekusi:

        9. `pick_up → on_location → on_trip → end_trip`

     9. **Driver tag biaya per segmen**

        10. Tiap passenger menanggung biaya dari drop-off sebelumnya sampai drop-off-nya sendiri (detail input via DA, di luar scope dokumen ini).

     10. **Dispatcher correction (opsional)**

         11. Dispatcher **tidak wajib review**, tapi **bisa edit** biaya segmen setelah `end_trip`, sampai batas X jam (configurable per customer). Semua edit tercatat ke audit trail.

     11. **Outscope setelah merged/dispatch**

         12. Order yang sudah di-merge/dispatch **tidak bisa di-edit** dan **tidak bisa ganti mobil**.

     12. **Cancel mid-flow**

         13. Dikonfirmasi **tidak mungkin secara operasional** membatalkan 1 booking di tengah trip setelah grup di-dispatch.

     13. Halaman order management tidak dipisah antara car sharing order dan non-car sharing order, tetapi diberikan flag dan pembeda

         14. Urutan berdasarkan approval paling awal

  2. Carpool Portal (customer management)

  3. User on board --> perlu confirm bagaimana ini?

     14. MyBB

     15. DA

     16. Carpool portal

  4. Driver App

     17. Card order akan satu, tetapi akan terdiri dari beberapa order ketika driver membuka detail order

     18. DA menampilkan list urutan titik drop off

         15. Sesuai yang sudah ditentukan oleh dispatcher

     19. Passcode akan cukup 1 untuk order car sharing

     20. Saat menjalankan order:

         16. Driver akan menjalankan di 1 card order car sharing

         17. Saat start order, driver akan diminta untuk input data start order (Km start dan passcode)

         18. Driver menjemput dari titik dan jam yang sama dari semua order

         19. Driver akan menjalankan order dari drop off pertama hingga drop off terakhir -> konsepnya hampir sama dengan multi destination

         20. Setiap selesai antar ke drop off, maka driver diminta untuk input extra (opsional) dan KM akhir (wajib)

         21. Saat driver jalan lagi ke destinasi berikutnya, DA tidak meminta user untuk input apapun

     21. Saat finish order:

         22. Driver akan diminta untuk input semua expense serta mapping ke order terkait

         23. Tidak semua expense akan di mapping ke order (bensin)

     22. Perhitungan KM per-order akan dikalkulasi secara real

         24. A – B – C – D 

         25. A – B 10 Km

         26. B – C  5 Km

         27. C – D 5 Km

         28. Total 20 Km

     23. Start order better ambil dari jam menuju drop offnya atau dari awal start order?

     24. Case:

         29. Gimana kalo ternyata ada salah satu order yang di cancel? Urutannya bisa diubah oleh driver?

         30. Kalo ada inap atau luar kota, itu di assign ke mana ya? Harusnya cuma ke order terakhir kan y?

         31. Apakah possible driver menjalankan order pada periode overtime (pickup/drop)

             1. Overtime pagi

             2. Overtime malam

  5. Kita perlu nambahin flagging apakah setiap order boleh car sharing or not

  6. Parameter untuk dispatch car sharing?

     25. Jarak antara titik pick up? **Harus sama**

     26. Tujuan dari order searah? **Tidak harus sama, tapi searah**

     27. Waktu pick up? **Toleransi 30 menit**

     28. Waktu durasi?

  7. Berapa maksimum reservasi yang bisa dijadiin satu?

  8. Impact ke reporting?

  9. Impact ke reimbursement?

     29. Pembebanan untuk extranya untuk ke beberapa order akan seperti apa?

  10. Out of scope:

      30. Tidak bisa order A berangkat tapi order B pulang

  11. Harus confirm ke user

      31. Bisa dari email/apps

      32. Hanya ketika ada order yang jam pickupnya berbeda

          32. Selalu ikut ke jam yang lebih pagi

          33. Yang dikirim hanya ke user yang jamnya berubah

          34. Selalu ke requestor

  12. Ada toleransi jam pck up 30 menit

  13. Di detail order saat sudah dispatch tampilin info dia sharing sama siapa

  14. Dalam satu car sharing tidak boleh ada lebih dari 1 order round trip

  15. Masukan jumlah penumpang di mybb

  16. Untuk car sharing multi destination tetap bisa tapi akan dicek manual oleh dispatcher

  17. Misal

      33. Order A:  senayan, bintaro

      34. Order B: bsd

  18. Di DA pengen untuk actual KM-nya

1. Recurring order (di hold dulu karena cuma adidas aja)

   1. Tercatat detail perjalanannya, beserta jamnya, trip extranya

   2. One time setting, ada periode recurring

   3. Unit dan drivernya akan selalu sama selama periode recurrint

   4. Opsi 2:

      1. Via etimesheet:

         1. Input extra di DA di tengah absen in-out

         2. Datanya dikirim ke TFM (reimbursementnya)

            1. NIP

            2. Customer – validasi tipe customer

            3. Kontrak

            4. Detail reimbursement

            5. Unit

      2. Create recurring order:

         3. Dispatcher harus set recurring order

         4. Edge case:

            6. PPK

            7. Pergantian mobil/unit

            8. Perpanjang perpendek kontrak

   5. Pertanyaan:

      3. Apakah kalau PPK ada reimbursement?

      4. Apakah dalam satu customer, ada beda kontrak yg titip reimburse ada yang tidak?

2. Titip reimburse (manual order by dispatcher)

   6. Role dispatcher bisa create order secara manual

   7. Syarat:

      5. Customernya ada

      6. Ada kontraknya

      7. Ada drivernya

      8. Ada unitnya

      9. Ada usernya

   8. Input data berikut:

      10. Nama user

      11. Jam pickup

      12. Jam drop off

      13. Durasi

      14. Titik destinasi

      15. Titik jemput

      16. Informasi reservasi

      17. Trip expense

   9. Bisa di reimburse

   10. Status order langsung completed

**Out of scope:**

1. Istilah titip reimburse – gampangnya ets non dedicated tapi reimbursenya ditiip ke kita

**PR:**

- Cari perbedaan reporting titip reimburse dengan dedicated order

### List concern untuk tim ops
1. Apakah user yang pickUp pointnya berbeda radius “x” meter ingin di cover?

   1. Saat in hanya user yang pickUp pointnya sama persis tetapi berbeda pickUp time saja

   2. Perlu configurable dan menuggu konfirmasi dari mas gun.

2. Sebelum user melakukan perjalanan, “x” jam sebelum perjalanan, kita perlu informasikan trip plan lagi ke user?

   3. Untuk memaksimalkan usage dari contract

3. Driver app yang ingin bagaimana?

4. Development tidak akan memberlakukan strict rule untuk car sharing

   4. 1 trip tetap dapat dijalankan dengan lebih dari 3 passengers

   5. Judgement rute searah tetap diserahkan kepada dispatcher

5. Ketika ada user yang tidak melakukan konfirmasi perubahan jam dari car sharing, apakah kita sepakat untuk auto confirm atau dibatalkan pesanan user tersebut?

6. Apakah kita perlu membuat setting customer yang bisa melakukan perjalanan car sharing ini customer A saja atau A dan B? Sehingga kita perlu buat togglenya

7. Case MPK, secara operational timesheet yang akan ke generate akan seperti apa? Impact terhadap historical data seperti apa dan impact terhadap order baru seperti apa?

8. Perhitungan timesheet untuk TFM

   6. Perhitungan jam kerja driver

   7. Overtime yang lintas hari

### 24 Jul'26 – Architect Discussion
1. Additional passenger maximum -> by config BE

2. Double validasi apakah confirm perjalanan untuk x time sebelum keberangkatan

   1. Untuk mengingatkan user, sehingga utilisasi penggunaan unit dan driver dapat dimaksimalkan

3. Rute searah

   2. Based on district?

   3. Additional library OSRM?

   4. Konsider ganjil genap

4. Notifikasi untuk dispatcher

5. Carpool portal

   5. Adjust customer management -> Carpool toggle

6. Carpool portal

   6. Order Management

      1. Grouping tidak dibuat, melainkan hanya membedakan Car sharing order dan non-Carsharing order

      2. Lalu dispatcher perlu memilih salah satu order user, maka baru muncul suggestion bisa matching dengan siapa saja

7. Outscope

   7. Ketika carsharing order sudah di merged/dispatch, sudah tidak bisa di-edit

   8. Ketika carsharing order sudah di marged/dispatch, tidak bisa ganti mobil

8. Ada konsiderasi TFM 1.2 yang perlu di inscope untuk Driver App
### 23 Jul'26 – Discussion with mba fifi
#### MyBB concern
- Need to explore, additional passenger field not only shown when user order car sharing. But it can be shown on non-carSharing order also. So dispatcher will always have capability to see how many passenger that will be there on 1 trip.

- Additional passenger IF carShare check = True

  - Additional Passenger that can be fill is only 1

  - So total on Booking from 1 user, maximum having 2 passenger, so it can be mixed with other’s booking

- Need to discuss

  - Architec:

    - Is it possible if we show all route journey to user who is applying Car Sharing trip?

    - Because, we need to make user aware of Car sharing trip plan, to manage their expectation and reduce their complain

  - Design:

    - Is it possible if we show all route journey to the user, who is applying car sharing trip?

    - If yes, where it should shown? And how to show it?
#### Carpool Portal
- Do not hardcode flexibiilty of assign carSharing user from Dispatcher pov

  - So dispatcher can assign all user who is check carSharing = true with full filled pre-requisite 

- Maps URL

  - How can we generate maps URL with multiple destination and show or send it to dispatcher from carpool portal?

  - Is there any possibility to user Waze URL, to see eligibility of “Ganjil/Genap” trip?

- Dispatcher need to determine order of all user trip from carpool portal based on aggregated route

- Carsharing will contain multiple order

- Do we need to share additional expenses mechanism and logic to AK team?
#### General
- Need to create new BRD?

- 
### 23 Jul'26 – Car sharing Carpool Portal
#### Executive Summary
Car sharing mengubah model dispatch dari **1 booking : 1 order** menjadi **N booking (maks 3 passenger total) : 1 order**, dieksekusi manual oleh dispatcher berbekal suggestion sistem — bukan matching otomatis. Tujuannya efisiensi unit/driver untuk trip dengan pickup dan rute searah.

**Catatan penting untuk Product Lead:** beberapa fondasi teknis yang menentukan kelayakan model ini (constraint data booking:order, kapasitas endpoint dispatch) masih dieskalasi ke BE tech lead per 2026-07-23 dan belum ada jawaban. Requirement ini ditulis sebagai target solusi, bukan scope yang sudah dikonfirmasi feasible.
#### Known scope


| Rule | Detail |
| --- | --- |
| Cap passenger (max passenger) | Maks 3 passenger total per grup (gabungan semua booking), berlaku untuk semua tipe kendaraan |
| Matching carsharing partner | Manual oleh dispatcher berbasis suggestion logic di carpool portal – Order Management lists |
| Alokasi biaya segmen | Tiap passenger menanggung biaya dari titik turun sebelumnya sampai titik turunnya sendiri (contoh: 3 user turun di B, C, D → user 1 tanggung A–B, user 2 tanggung B–C, user 3 tanggung C–D) |
| Evidence for additional expenses | Verifikasi bergantung penuh pada input manual driver (foto struk + tag booking) |
| Cancel post-lock | Setelah terkunci (post-approval / post-assign driver+unit), tidak ada pilihan cancel the trip dari user. |
#### Dispatcher Flow & Requirements
**Order list yang ditampilkan pada Order Management** menampilkan kandidat real-time saat dispatcher membuka layar dispatch, berdasarkan: pickup point sama persis (hanya dari autocomplete, tanpa pin custom), selisih waktu jemput ≤30 menit dari yang paling pagi, dan tipe trip One-Way + single destination (round-trip/multi-dropoff tidak eligible).

Sistem generate URL Google Maps dari titik-titik kandidat; dispatcher menilai searah/tidaknya secara visual — tidak ada validasi rute otomatis.

**Assign:** dispatcher meng-assign N booking ke 1 driver+unit dalam satu aksi. Ini butuh endpoint baru atau extend endpoint existing (kemungkinan didesain untuk 1 booking/aksi) — belum dikonfirmasi BE, lihat Open Items #1.

**Validasi cap passenger — wajib di 3 titik:** tampilan dispatcher (lihat jumlah passenger tiap booking sebelum digabung), backend (hard reject kalau agregat >3), dan UI assign.

**Correction capability:** dispatcher tidak wajib review, tapi bisa edit biaya per segmen setelah `end_trip`, sampai batas X jam (configurable per customer). Semua edit tercatat di audit trail.
#### Status Model — (Not final yet)
Status baru `find partner → confirmation → confirm` diperlukan, tapi belum jelas apakah ini status TYPE baru (3rd track paralel dengan Booking & Order) atau sub-state dari `Booking.planned`. Ini bukan detail kosmetik — memengaruhi `mst_statuses`, notifikasi, dan cara `GetListReservations` membaca state. **Harus diselesaikan dengan tech lead sebelum migrasi status ditulis.**

Decline mengembalikan status ke `find partner` (bukan status terminal) — perlu verifikasi apakah `topic_revoke_order_event` mendukung partial revoke (1 booking dari grup), lihat Open Items #3.
#### Note Carpool
- Gimana kalau pickup dan drop off point itu sama persis?

  - Bagaimana cara membagi pembebanan tambahan expenses

  - Bagaimana KM start dan KM end dari order ini?
### 23 Jul 26 – Car sharing DA
1. Card order akan satu, tetapi akan terdiri dari beberapa order ketika driver membuka detail order

2. DA menampilkan list urutan titik drop off yang sudah ditentukan dispatcher di portal

3. Passcode akan cukup 1 untuk seluruh reservasi di order car sharing

4. Saat menjalankan order:

   1. Driver akan menjalankan di 1 card order car sharing

   2. Saat start order, driver akan diminta untuk input data start order (Km start dan passcode)

   3. Driver menjemput dari titik dan jam yang sama dari semua order

   4. Driver akan menjalankan order dari drop off pertama hingga drop off terakhir -> konsepnya sama dengan multi destination

   5. Setiap selesai antar ke drop off, maka driver diminta untuk input extra (opsional) dan KM akhir (wajib). Harus cover untuk case extra mobil listrik dan mobil bensin

   6. Saat driver jalan lagi ke destinasi berikutnya, DA tidak meminta user untuk input apapun

5. Saat finish order:

   7. Driver akan diminta untuk input semua expense serta mapping ke order terkait

   8. Tidak semua expense akan di mapping ke order (bensin)

6. Perhitungan KM per-order akan dikalkulasi secara real

   9. A – B – C – D 

   10. A – B 10 Km

   11. B – C  5 Km

   12. C – D 5 Km

   13. Total 20 Km

7. Start order better ambil dari jam menuju drop offnya atau dari awal start order?

8. Case:

   14. Gimana kalo ternyata ada salah satu order yang di cancel? Urutannya bisa diubah oleh driver?

   15. Kalo ada inap atau luar kota, itu di assign ke mana ya? Harusnya cuma ke order terakhir kan y?

   16. Apakah possible driver menjalankan order pada periode overtime (pickup/drop)

       1. Overtime pagi

       2. Overtime malam

### 21 July'26 – Car sharing on myBB
#### Konsep dasar
Car sharing = beberapa reservasi digabung dalam **1 mobil / 1 driver**.

- Jumlah reservasi yang digabung **bisa sampai 3**, tidak dibatasi 2.

- Batas utama: **total penumpang gabungan ≤ 3 orang.**

- Kombinasi valid selama total ≤ 3, contoh: 3 solo reserver (1+1+1), atau 1 reserver + 1 passenger tambahan + 1 solo reserver (2+1), dst.

- Tiap reserver boleh membawa maks **2 passenger tambahan** (sehingga bersama pemesan = 3). Jika satu reservasi sudah 3 orang, mobil penuh dan tidak bisa di-match.

**Syarat matching:**

- Pickup point sama.

- Rute destinasi searah.

- Selisih waktu penjemputan ≤ 30 menit.

- Total penumpang gabungan ≤ 3.
#### Alur reservasi (happy flow)
1. User input trip:

   1. Lokasi pickup

   2. Lokasi destinasi

   3. Tanggal

   4. Durasi

   5. Depart time (one-way / roundtrip)

   6. Catatan pengemudi (opsional)

2. User centang checkbox **car sharing** di searchbox

   7. Terdapat tooltip untuk menampil **informasi risiko** perjalanan car sharing.

3. Check, checkbox car sharing

   8. Terdapat field baru yang perlu diisi oleh user untuk **informasi passenger tambahan** (maks 2).

4. Setelah user melengkapi field yang perlu diisi dibawah ini, maka user dapat melanjutkan tahap reservasi ke halaman centre cost

   9. Lokasi Pickup

   10. Lokasi Destinasi

   11. Pilih tanggal

   12. Pilih durasi

   13. Depart time (Oneway/roundtrip)

   14. Catatan pengemudi (optional)

   15. Informasi passenger tambahan (mandatory to fill)

5. Setelah user mengatur value dari halaman cost centre, maka user dapat melanjutkan proses reservasi

6. Reservasi masuk **"Daftar Pengajuan"**.

#### Model status car sharing
Alur status: `find partner` **→** `confirmation` **→** `confirm`

| Status | Arti |
| --- | --- |
| Find Partner | Dispatcher mencari peer & rute searah. Driver + unit **belum** di-assign.  |
| Confirmation | Peer sudah ketemu, driver + unit **sudah** di-assign. User dengan waktu lebih lama diminta konfirmasi maju keberangkatan. |
| Confirm | User setuju perubahan waktu. |
Note:

1. Jika user **Decline** → status kembali ke `find partner`.

2. Status umum "Daftar Pengajuan" lain: Semua, Menunggu persetujuan, Disetujui, Ditolak, Dibatalkan.
#### Aturan perubahan waktu (30 menit)
Perubahan waktu **hanya maju** (lebih awal), maksimum **30 menit**.

- Acuan: waktu penjemputan **paling awal** di antara reservasi yang di-match.

- **Setiap** user yang waktunya lebih lama (dalam rentang ≤ 30 menit dari yang paling awal) diminta konfirmasi untuk maju.

- User dengan waktu penjemputan **paling awal** tidak berubah; yang menyesuaikan selalu yang lebih lama.

**Contoh (2 reservasi):** User A pickup 08:30, User B pickup 08:00, pickup point sama & rute searah → User A diminta konfirmasi maju ke 08:00.
#### Konfirmasi via Push Notification
Tujuan notif: mengingatkan user ada order aktif & perlu take action (jika tidak, trip yang direncanakan tidak akan berlangsung).

- User klik notif → redirect ke **Detail Perjalanan**, berisi:

  - Reservation ID + label status (`car sharing - confirmation`)

  - Waktu perjalanan (Hari, DD MM YYYY, HH:MM WIB, durasi)

  - Nama penumpang

  - **Data partner perjalanan** (bisa lebih dari satu): Nama, Divisi, Departemen

  - Rute perjalanan keseluruhan berdasarkan urutan

  - Box **Confirm / Decline**

- **Aksi:**

  - **Confirm** → status jadi `car sharing - confirm`, user kembali ke homepage carpooling.

  - **Decline** → status kembali ke `find partner`, user kembali ke homepage carpooling.

  - **Timeout** → jika user tidak Confirm maupun Decline hingga **x jam** sebelum keberangkatan (**x configurable oleh BE**), maka **reservasi user tersebut dibatalkan**. Hanya reservasi user yang tidak merespons yang batal; user lain (waktu lebih awal) tetap jalan normal.

#### Edit & Cancel
Edit & Cancel tersedia **hanya sampai**:

- **Customer config approval = True** → sampai sebelum status `approved`. Setelah `approved`, tombol hilang.

- **Customer config approval = False** → sampai sebelum dispatcher assign **driver + unit**. Setelah di-assign, tombol hilang.

**Turunan ke state car sharing:**

| **State** | **Config = True** | **Config = False** |
| --- | --- | --- |
| find partner | Hilang (sudah post-approval) | Tersedia (driver+unit belum di-assign) |
| confirmation | Hilang | Hilang (driver+unit sudah di-assign) |
| confirm | Hilang | Hilang  |
1. **Halaman Edit** memungkinkan ubah:

   1. Pickup point

   2. Destination point

   3. Trip time (trip date, trip time, trip duration, trip type one-way/roundtrip)

   4. Car sharing (opsi)

   5. Driver notes (opsi)

   6. IF carsharing check box

      1. True, show additional field untuk additional passenger

      2. False, show additional field untuk additional passenger

2. Setelah user melakukan edit, maka user dapat lanjut ke halaman cost center 

3. Setelah user menyesuaikan value dari cost center, maka user dapat melanjutkan journey edit sehingga trip plan user ter-update.
### 17 Jul 26
Carsharing

- Rute searah

  - Opsi 1

    - Generate Google maps URL dengan kombinasi rute cahSharing user --> Untuk digunakan oleh dispatcher untuk menentukan searah atau tidak 

  - Opsi 2: (less likely happen) 

    - Menggunakan exact parameter seperti sudut atau lainnya	

  - Grouping order berdasarkan user yang memungkinakan rutenya searah for car sharing

    - Perlu menentukan priority dari parameter

      - Waktu jemput

        - Need to configurable based on each customer

      - Pickup point

      - Trip type

        - OneWay

  - Impacted service

    - MyBB

      - Notify user for approval of carSharing partner trough:

        - Email

        - PushNotif

        - (need to discuss with designer)

      - Reservasion page

        - Car sharing information

        - Car sharing checkBox (flag)

          - IF user check the checkbox --> show passenger input (gabisa lebih dari 2)

            - Opsi 1: FIll with number (manual input)

            - Opsi 2: Radio button (1/2)

        - Tool tip information of carSharing

          - User perlu aware akan resikonya

    - DA

    - Carpool portal

      - Perlu menampilkan orang yang akan jadi barengan

        - Nama

        - Divisi

        - Departemen

      - Automate edit Waktu penjemputan user yang terdampak

      - Open eligibility 1 pair driver-unit assigned to more than 1 user on the same date and time

        - Consider timezone to have same comparison

      - Update dispatch UI on order management

        - Car sharing flag (true/false)

        - Combination of multiple destination maps (google URL)

        - Passenger on each user, value (numeric)

      - Update order management UI

        - Assigned driver who will get carSharing journey

        - Order value will adjusted with [{n}] user and

      - Adjust Customer management menu

        - Add parameter, carSharing = true/false

          - True --> all configuration will shown to the user and dispathcer

          - False --> all adjustment will not applied for car sharing

    - Is this will impact to timesheet?? --> need to discuss with Architec team

### 16 Jul'26 – VIsit to kalibata pool
Point

- What we’ve done and on progress is

  - TFM 1.1

  - TFM 1.2 (on progress and need kalibata team to test if it’s already done)

- TFM 1.3

  - Already on the scope

    - Reservasi carpool

    - Dedicated recurring

    - Tanpa reimburse

    - Scope that still need to deepDive

      - Car sharing

      - Titip Reimburse

- Car sharing (Discussion)

  - Pre-requisite of car sharing requirement

    - Rute searah

      - Titik pickup harus sama (harus exact sama)

      - User harus berasal dari branch yang sama

      - Route dari seluruh penumpang harus searah berdasarkan destinatisi

    - Memiliki kemiripan waktu jemput

      - Toleransi waktu 30 menit berbeda dengan customer lain

      - Menyelaraskan waktu lebih awal antar user

        - User 1 pickup jam 08.30

        - User 2 pickup jam 08.00

        - Result: User 1 akan dikonfirmasi berubah menjadi jam 08.00

          - Jika setuju --> Car sharing requirement terpenuhi

          - Jika tidak setuju --> Car sharing requirement tidak terpenuhi

    - Membutuhkan persetujuan customer

      - Pre-reservasi

        - User perlu menyetujui kemungkinan yang akan terjadi jika ingin melakukan car sharing, melalui check box dan information tool tip

        - Information tool tip akan berisi 

          - resiko yang akan terjadi jika customer melakukan perjalanan dengan car sharing

          - User akan mendapatkan pengalaman car sharing jika ada user yang memiliki kemiripan dengan

            - Pickup point

            - Waktu penjemputan

            - Tujuan perjalanan

            - Durasi book

            - Trip type (one way / roundtrip)

        - Jika user memilih atau “check” bagian car sharing, maka ada field tambahan yang perlu diisi yaitu total penumpang yang dipesan oleh reserver (user)

      - After reservasi user

        - Jika dispatcher menemukan kemiripan dari user journey plan, maka dispatcher perlu konfirmasi kepada user terkait berdasarkan kemiripan parameter berikut:

          - Pickup point

          - Waktu penjemputan

          - Tujuan perjalanan

          - Durasi book

          - Trip type (one way / roundtrip)

        - User akan dihubungi oleh dispatcher untuk konfirmasi ketersediaan car sharing

          - Jika bersedia, maka dispatcher perlu book vehicle

          - Jika tidak bersedia, maka dispatcher perlu mencari driver dan unit lain

        - Ketika user dihubungi oleh dispatcher, dispatcher perlu menginformasikan user lainnya yang akan menjadi rekan satu perjalanan berdasarkan

          - Tujuan perjalanan yang akan dituju

          - Informasi rekan satu perjalanan

            - Nama

            - Divisi

            - Departemen

      - User yang akan mendapatkan konfirmasi perubahan waktu hanya kepada user yang terdampak, maka hanya customer 1 (08.30) saja yang mendapatkan informasi perubahan

    - **Concern**

      - ~~Bagaimana bikin customer aware bahwa journey yang akan dilalui itu car sharing?~~ 

        - Terdapat user journey di pre-reservasi dan post-reservasi melalui dispatcher untuk meningkatkan user awareness

      - Pemesanan di hari H (Today) jarang melakukan car sharing

        - Jika ada, akan dicarikan seadanya untuk carpooling --> need to confirm with mas ardi

      - Maskimal 3 penumpang dalam 1 car sharing

        - Ketika user “check” bagian checkbox untuk carsharing feature, maka akan muncul field tambahan untuk input seat yang di book oleh 1 reserver

      - **Car** **sharing tidak bisa autoDispatch saat ini**

        - Karena kita tidak bisa makesure trip journey user selalu searah

        - Need to explore, to define parameter

          - Trip searah = true/false

          - Menggunakan parameter sudut dari kombinasi titik titik pickup and destination

      - Perlu discuss dengan DA untuk melihat adjustment yang diperlukan untuk support feautre car sharing

      - Bagi waktu invoice

        - Waktu

          - Menit --> fix cost

          - FIx cost itu apa aja?

        - KM (jarak)

          - Bahan bakar

        - Overtime

        - Impact parameter parameter ini terhadap invoice seperti apa?

      - Perhitungan cost itu akan dihitung pada akhir bulan, considering setiap trip yang terjadi pada 1 bulan tersebut untuk menghitung 

        - Fix cost

        - Bahan bakar

      - Perlu mencantumkan informasi resiko jika user ingin menggunakan car sharing feature

        - Waktu penjemputan akan berubah

        - User ada kemungkinan menempuh perjalanan dengan waktu yang lebih lama

        - User akan bersama user lainnya di perjalanan yang akan dilakukan

Titip reimburse

    - Driver dedicated feature

    - Kondisi saat ini tidak menggunakan DA (masih menggunakan eTimesheet)

      - Ada kebutuhan driver menggunakan DA untuk upload extra expenses untuk memudahkan dispatcher

    - 

  - CRF (fisik)

    - Kondisi saat ini digunakan sebagai backup jika server down

    - Ada kebutuhan customer untuk mendapatkan invoice fisik 

      - Driver --> Dispatcher --> Petugas admin

    - 

  - Case di lapangan

    - Ada kebutuhan untuk view activity cross city/daerah dari 1 customer (company)?
