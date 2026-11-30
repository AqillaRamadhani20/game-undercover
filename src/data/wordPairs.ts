import type { WordPair } from '../types/game';

export const DEFAULT_WORD_PAIRS: WordPair[] = [
  // ==========================================
  // 1. Makanan & Minuman (45 Pasang)
  // ==========================================
  { id: 'wp-1', category: 'Makanan & Minuman', wordA: 'Kopi', wordB: 'Teh', hint: 'Minuman santai populer' },
  { id: 'wp-2', category: 'Makanan & Minuman', wordA: 'Bakso', wordB: 'Soto', hint: 'Kuliner kuah gurih' },
  { id: 'wp-3', category: 'Makanan & Minuman', wordA: 'Boba', wordB: 'Cendol', hint: 'Minuman manis berbutir' },
  { id: 'wp-4', category: 'Makanan & Minuman', wordA: 'Selai Cokelat', wordB: 'Selai Kacang', hint: 'Olesan roti yang manis dan kental' },
  { id: 'wp-5', category: 'Makanan & Minuman', wordA: 'Burger', wordB: 'Sandwich', hint: 'Roti dengan isian lauk dan sayuran' },
  { id: 'wp-6', category: 'Makanan & Minuman', wordA: 'Rawon', wordB: 'Gulai', hint: 'Masakan kuah bumbu pekat' },
  { id: 'wp-7', category: 'Makanan & Minuman', wordA: 'Siomay', wordB: 'Batagor', hint: 'Jajanan bumbu kacang' },
  { id: 'wp-8', category: 'Makanan & Minuman', wordA: 'Tempe', wordB: 'Tahu', hint: 'Olahan kedelai bergizi' },
  { id: 'wp-9', category: 'Makanan & Minuman', wordA: 'Rendang', wordB: 'Semur', hint: 'Olahan daging kecap/rempah' },
  { id: 'wp-10', category: 'Makanan & Minuman', wordA: 'Mi', wordB: 'Bihun', hint: 'Bahan makanan berbentuk untaian panjang' },
  { id: 'wp-11', category: 'Makanan & Minuman', wordA: 'Cilok', wordB: 'Cireng', hint: 'Camilan aci kenyal' },
  { id: 'wp-12', category: 'Makanan & Minuman', wordA: 'Bakwan', wordB: 'Risol', hint: 'Gorengan renyah' },
  { id: 'wp-13', category: 'Makanan & Minuman', wordA: 'Ketoprak', wordB: 'Pecel', hint: 'Sayuran siram bumbu kacang' },
  { id: 'wp-14', category: 'Makanan & Minuman', wordA: 'Donat', wordB: 'Roti', hint: 'Kudapan berbahan tepung gandum' },
  { id: 'wp-15', category: 'Makanan & Minuman', wordA: 'Semangka', wordB: 'Melon', hint: 'Buah segar berair' },
  { id: 'wp-16', category: 'Makanan & Minuman', wordA: 'Jeruk', wordB: 'Lemon', hint: 'Buah sitrus masam manis' },
  { id: 'wp-17', category: 'Makanan & Minuman', wordA: 'Durian', wordB: 'Nangka', hint: 'Buah beraroma wangi kuat' },
  { id: 'wp-18', category: 'Makanan & Minuman', wordA: 'Apel', wordB: 'Pir', hint: 'Buah renyah berair' },
  { id: 'wp-19', category: 'Makanan & Minuman', wordA: 'Nanas', wordB: 'Kedondong', hint: 'Buah asam manis yang sering dipakai untuk rujak' },
  { id: 'wp-20', category: 'Makanan & Minuman', wordA: 'Rempeyek', wordB: 'Kerupuk', hint: 'Teman makan pelengkap renyah' },
  { id: 'wp-21', category: 'Makanan & Minuman', wordA: 'Emping', wordB: 'Keripik', hint: 'Camilan garing asin' },
  { id: 'wp-22', category: 'Makanan & Minuman', wordA: 'Susu Sapi', wordB: 'Susu Kedelai', hint: 'Minuman putih yang dapat disajikan hangat atau dingin' },
  { id: 'wp-23', category: 'Makanan & Minuman', wordA: 'Yoghurt', wordB: 'Yakult', hint: 'Minuman fermentasi asam segar' },
  { id: 'wp-24', category: 'Makanan & Minuman', wordA: 'Sambal', wordB: 'Saus', hint: 'Pelengkap rasa pedas' },
  { id: 'wp-25', category: 'Makanan & Minuman', wordA: 'Gula Pasir', wordB: 'Gula Halus', hint: 'Pemanis putih untuk minuman atau kue' },
  { id: 'wp-26', category: 'Makanan & Minuman', wordA: 'Garam', wordB: 'Micin', hint: 'Bumbu penyedap masakan' },
  { id: 'wp-27', category: 'Makanan & Minuman', wordA: 'Mentega', wordB: 'Margarin', hint: 'Lemak oles untuk roti dan bahan kue' },
  { id: 'wp-28', category: 'Makanan & Minuman', wordA: 'Sate Ayam', wordB: 'Sate Kambing', hint: 'Potongan daging bertusuk yang dibakar' },
  { id: 'wp-29', category: 'Makanan & Minuman', wordA: 'Lontong', wordB: 'Ketupat', hint: 'Beras yang dimasak padat dalam pembungkus' },
  { id: 'wp-30', category: 'Makanan & Minuman', wordA: 'Cincau', wordB: 'Jeli', hint: 'Bahan kenyal yang sering menjadi isian minuman' },
  // Tambahan Makanan & Minuman
  { id: 'wp-157', category: 'Makanan & Minuman', wordA: 'Martabak Manis', wordB: 'Pukis', hint: 'Kue adonan tebal yang dimasak di cetakan' },
  { id: 'wp-158', category: 'Makanan & Minuman', wordA: 'Pempek', wordB: 'Otak-otak', hint: 'Olahan ikan berbumbu khas' },
  { id: 'wp-159', category: 'Makanan & Minuman', wordA: 'Klepon', wordB: 'Onde-onde', hint: 'Kue bulat dengan isian dan lapisan luar berbeda' },
  { id: 'wp-160', category: 'Makanan & Minuman', wordA: 'Opor', wordB: 'Lodeh', hint: 'Masakan berkuah santan gurih' },
  { id: 'wp-161', category: 'Makanan & Minuman', wordA: 'Nasi Uduk', wordB: 'Nasi Kuning', hint: 'Nasi gurih spesial acara pesta' },
  { id: 'wp-162', category: 'Makanan & Minuman', wordA: 'Wedang Jahe', wordB: 'Bajigur', hint: 'Minuman hangat tradisional rempah' },
  { id: 'wp-163', category: 'Makanan & Minuman', wordA: 'Permen Kapas', wordB: 'Lolipop', hint: 'Permen manis yang biasa disajikan dengan stik' },
  { id: 'wp-164', category: 'Makanan & Minuman', wordA: 'Sosis', wordB: 'Nugget', hint: 'Olahan daging proses siap goreng' },
  { id: 'wp-165', category: 'Makanan & Minuman', wordA: 'Lapis Legit', wordB: 'Lapis Surabaya', hint: 'Kue manis dengan susunan berlapis' },
  { id: 'wp-166', category: 'Makanan & Minuman', wordA: 'Lemper', wordB: 'Arem-arem', hint: 'Kudapan berisi lauk yang dibungkus daun pisang' },
  { id: 'wp-167', category: 'Makanan & Minuman', wordA: 'Es Krim', wordB: 'Gelato', hint: 'Dessert beku manis creamy' },
  { id: 'wp-168', category: 'Makanan & Minuman', wordA: 'Pangsit', wordB: 'Siomay', hint: 'Adonan berisi daging yang dapat dikukus' },
  { id: 'wp-169', category: 'Makanan & Minuman', wordA: 'Steak', wordB: 'Satai', hint: 'Olahan daging yang dipanggang' },
  { id: 'wp-170', category: 'Makanan & Minuman', wordA: 'Jamu', wordB: 'Wedang Uwuh', hint: 'Minuman tradisional dengan bahan rempah' },
  { id: 'wp-171', category: 'Makanan & Minuman', wordA: 'Ayam Geprek', wordB: 'Ayam Penyet', hint: 'Ayam goreng yang ditekan dan disajikan dengan sambal' },

  // ==========================================
  // 2. Benda Sehari-hari (38 Pasang)
  // ==========================================
  { id: 'wp-31', category: 'Benda Sehari-hari', wordA: 'Sepatu', wordB: 'Sandal', hint: 'Alas kaki' },
  { id: 'wp-32', category: 'Benda Sehari-hari', wordA: 'Payung', wordB: 'Jas Hujan', hint: 'Perlengkapan untuk melindungi tubuh dari hujan' },
  { id: 'wp-33', category: 'Benda Sehari-hari', wordA: 'Kasur', wordB: 'Sofa', hint: 'Tempat duduk atau rebahan empuk' },
  { id: 'wp-34', category: 'Benda Sehari-hari', wordA: 'Bantal', wordB: 'Guling', hint: 'Teman tidur di ranjang' },
  { id: 'wp-35', category: 'Benda Sehari-hari', wordA: 'Kacamata', wordB: 'Lensa Kontak', hint: 'Alat bantu penglihatan yang dipakai pada mata' },
  { id: 'wp-36', category: 'Benda Sehari-hari', wordA: 'Kalung', wordB: 'Gelang', hint: 'Perhiasan aksesoris tubuh' },
  { id: 'wp-37', category: 'Benda Sehari-hari', wordA: 'Dompet', wordB: 'Tas', hint: 'Wadah penyimpan uang dan barang' },
  { id: 'wp-38', category: 'Benda Sehari-hari', wordA: 'Pensil', wordB: 'Pulpen', hint: 'Alat tulis tangan' },
  { id: 'wp-39', category: 'Benda Sehari-hari', wordA: 'Piring', wordB: 'Mangkuk', hint: 'Wadah sajian makanan' },
  { id: 'wp-40', category: 'Benda Sehari-hari', wordA: 'Sendok', wordB: 'Garpu', hint: 'Alat makan di tangan' },
  { id: 'wp-41', category: 'Benda Sehari-hari', wordA: 'Gelas', wordB: 'Cangkir', hint: 'Wadah minuman' },
  { id: 'wp-42', category: 'Benda Sehari-hari', wordA: 'Ember', wordB: 'Gayung', hint: 'Wadah air di kamar mandi' },
  { id: 'wp-43', category: 'Benda Sehari-hari', wordA: 'Selimut', wordB: 'Bedcover', hint: 'Kain penutup tubuh saat tidur' },
  { id: 'wp-44', category: 'Benda Sehari-hari', wordA: 'Sisir', wordB: 'Sikat Rambut', hint: 'Alat bergigi atau berbulu untuk merapikan rambut' },
  { id: 'wp-45', category: 'Benda Sehari-hari', wordA: 'Botol', wordB: 'Termos', hint: 'Wadah cairan portabel' },
  { id: 'wp-46', category: 'Benda Sehari-hari', wordA: 'Sabun', wordB: 'Sampo', hint: 'Pembersih badan dan kepala' },
  { id: 'wp-47', category: 'Benda Sehari-hari', wordA: 'Sapu', wordB: 'Pel', hint: 'Alat bersih lantai' },
  { id: 'wp-48', category: 'Benda Sehari-hari', wordA: 'Gunting', wordB: 'Pisau', hint: 'Benda tajam pemotong' },
  { id: 'wp-49', category: 'Benda Sehari-hari', wordA: 'Kaca Bening', wordB: 'Kaca Buram', hint: 'Bahan kaca dengan tingkat tembus pandang berbeda' },
  { id: 'wp-50', category: 'Benda Sehari-hari', wordA: 'Lilin', wordB: 'Senter', hint: 'Penerang dalam gelap' },
  { id: 'wp-51', category: 'Benda Sehari-hari', wordA: 'Koper', wordB: 'Ransel', hint: 'Tas untuk bepergian jauh' },
  { id: 'wp-52', category: 'Benda Sehari-hari', wordA: 'Kunci', wordB: 'Gembok', hint: 'Pengaman pintu dan lemari' },
  { id: 'wp-53', category: 'Benda Sehari-hari', wordA: 'Kaus Kaki', wordB: 'Sarung Tangan', hint: 'Pakaian kecil yang membungkus ujung anggota tubuh' },
  { id: 'wp-54', category: 'Benda Sehari-hari', wordA: 'Topi', wordB: 'Helm', hint: 'Pelindung bagian kepala' },
  { id: 'wp-55', category: 'Benda Sehari-hari', wordA: 'Kemeja', wordB: 'Kaus Polo', hint: 'Pakaian atasan berkerah' },
  { id: 'wp-56', category: 'Benda Sehari-hari', wordA: 'Celana', wordB: 'Rok', hint: 'Pakaian bawahan' },
  { id: 'wp-57', category: 'Benda Sehari-hari', wordA: 'Penggaris', wordB: 'Meteran', hint: 'Alat ukur panjang' },
  { id: 'wp-58', category: 'Benda Sehari-hari', wordA: 'Penghapus', wordB: 'Cairan Koreksi', hint: 'Alat untuk memperbaiki kesalahan tulisan' },
  // Tambahan Benda Sehari-hari
  { id: 'wp-172', category: 'Benda Sehari-hari', wordA: 'Kipas', wordB: 'AC', hint: 'Pendingin dan penyejuk udara ruangan' },
  { id: 'wp-173', category: 'Benda Sehari-hari', wordA: 'Kulkas', wordB: 'Freezer', hint: 'Penyimpan makanan berpendingin' },
  { id: 'wp-174', category: 'Benda Sehari-hari', wordA: 'Setrika', wordB: 'Steamer', hint: 'Perata kerutan pakaian' },
  { id: 'wp-175', category: 'Benda Sehari-hari', wordA: 'Spidol', wordB: 'Krayon', hint: 'Alat warna untuk menggambar' },
  { id: 'wp-176', category: 'Benda Sehari-hari', wordA: 'Paku', wordB: 'Sekrup', hint: 'Pengikat material bangunan' },
  { id: 'wp-177', category: 'Benda Sehari-hari', wordA: 'Karpet', wordB: 'Tikar', hint: 'Alas lantai tempat duduk' },
  { id: 'wp-178', category: 'Benda Sehari-hari', wordA: 'Amplop', wordB: 'Map', hint: 'Pembungkus surat atau dokumen' },
  { id: 'wp-179', category: 'Benda Sehari-hari', wordA: 'Kalender', wordB: 'Agenda', hint: 'Pencatat hari dan jadwal kegiatan' },
  { id: 'wp-180', category: 'Benda Sehari-hari', wordA: 'Kompor', wordB: 'Tungku', hint: 'Alat memasak sumber panas api' },
  { id: 'wp-181', category: 'Benda Sehari-hari', wordA: 'Blender', wordB: 'Mixer', hint: 'Alat dapur pengaduk dan pemotong' },

  // ==========================================
  // 3. Hewan & Alam (36 Pasang)
  // ==========================================
  { id: 'wp-59', category: 'Hewan & Alam', wordA: 'Kucing', wordB: 'Anjing', hint: 'Hewan peliharaan favorit' },
  { id: 'wp-60', category: 'Hewan & Alam', wordA: 'Singa', wordB: 'Harimau', hint: 'Predator buas berkaki empat' },
  { id: 'wp-61', category: 'Hewan & Alam', wordA: 'Bukit', wordB: 'Gunung', hint: 'Bentang alam tinggi yang dapat didaki' },
  { id: 'wp-62', category: 'Hewan & Alam', wordA: 'Danau', wordB: 'Sungai', hint: 'Genangan atau aliran air' },
  { id: 'wp-63', category: 'Hewan & Alam', wordA: 'Hujan', wordB: 'Badai', hint: 'Cuaca berangin dan berair' },
  { id: 'wp-64', category: 'Hewan & Alam', wordA: 'Matahari', wordB: 'Bulan', hint: 'Benda langit penerang' },
  { id: 'wp-65', category: 'Hewan & Alam', wordA: 'Bebek', wordB: 'Angsa', hint: 'Unggas air paruh pipih' },
  { id: 'wp-66', category: 'Hewan & Alam', wordA: 'Kuda', wordB: 'Zebra', hint: 'Hewan berkuku pelari cepat' },
  { id: 'wp-67', category: 'Hewan & Alam', wordA: 'Kura-kura', wordB: 'Penyu', hint: 'Reptil bercangkang dengan tempat hidup berbeda' },
  { id: 'wp-68', category: 'Hewan & Alam', wordA: 'Semut', wordB: 'Rayap', hint: 'Serangga kecil yang hidup berkoloni' },
  { id: 'wp-69', category: 'Hewan & Alam', wordA: 'Gajah', wordB: 'Badak', hint: 'Mamalia besar berkulit tebal' },
  { id: 'wp-70', category: 'Hewan & Alam', wordA: 'Kelinci', wordB: 'Hamster', hint: 'Hewan peliharaan berbulu kecil lucu' },
  { id: 'wp-71', category: 'Hewan & Alam', wordA: 'Mawar', wordB: 'Melati', hint: 'Bunga harum menawan' },
  { id: 'wp-72', category: 'Hewan & Alam', wordA: 'Hutan', wordB: 'Kebun', hint: 'Hamparan pepohonan rimbun' },
  { id: 'wp-73', category: 'Hewan & Alam', wordA: 'Hutan Bakau', wordB: 'Hutan Pinus', hint: 'Kawasan pepohonan dengan lingkungan tumbuh berbeda' },
  { id: 'wp-74', category: 'Hewan & Alam', wordA: 'Awan', wordB: 'Kabut', hint: 'Kumpulan titik air yang tampak putih di udara' },
  { id: 'wp-75', category: 'Hewan & Alam', wordA: 'Belalang', wordB: 'Jangkrik', hint: 'Serangga pelompat berbunyi' },
  { id: 'wp-76', category: 'Hewan & Alam', wordA: 'Hiu', wordB: 'Paus', hint: 'Raksasa penghuni lautan' },
  { id: 'wp-77', category: 'Hewan & Alam', wordA: 'Gorila', wordB: 'Simpanse', hint: 'Primata besar dengan lengan panjang' },
  { id: 'wp-78', category: 'Hewan & Alam', wordA: 'Elang', wordB: 'Alap-alap', hint: 'Burung pemangsa bercakar tajam' },
  { id: 'wp-79', category: 'Hewan & Alam', wordA: 'Lebah', wordB: 'Tawon', hint: 'Serangga terbang yang dapat menyengat' },
  { id: 'wp-80', category: 'Hewan & Alam', wordA: 'Buaya', wordB: 'Biawak', hint: 'Reptil bersisik dengan ekor panjang' },
  { id: 'wp-81', category: 'Hewan & Alam', wordA: 'Kambing', wordB: 'Domba', hint: 'Ternak herbivora berbulu' },
  { id: 'wp-82', category: 'Hewan & Alam', wordA: 'Sapi', wordB: 'Kerbau', hint: 'Ternak besar penghasil susu/tenaga' },
  { id: 'wp-83', category: 'Hewan & Alam', wordA: 'Kelapa', wordB: 'Sawit', hint: 'Pohon palem kaya minyak' },
  { id: 'wp-84', category: 'Hewan & Alam', wordA: 'Laut', wordB: 'Danau', hint: 'Perairan luas dengan permukaan terbuka' },
  // Tambahan Hewan & Alam
  { id: 'wp-182', category: 'Hewan & Alam', wordA: 'Kepiting', wordB: 'Udang', hint: 'Hewan laut berkulit keras enak dimakan' },
  { id: 'wp-183', category: 'Hewan & Alam', wordA: 'Cumi', wordB: 'Gurita', hint: 'Hewan laut bertinta berkaki banyak' },
  { id: 'wp-184', category: 'Hewan & Alam', wordA: 'Kelelawar', wordB: 'Burung Hantu', hint: 'Hewan terbang yang aktif pada malam hari' },
  { id: 'wp-185', category: 'Hewan & Alam', wordA: 'Rusa', wordB: 'Kijang', hint: 'Hewan bertanduk lari kencang di hutan' },
  { id: 'wp-186', category: 'Hewan & Alam', wordA: 'Flamingo', wordB: 'Bangau', hint: 'Burung kaki panjang berdiri satu kaki' },
  { id: 'wp-187', category: 'Hewan & Alam', wordA: 'Panda', wordB: 'Beruang Kutub', hint: 'Mamalia besar berbulu yang termasuk keluarga beruang' },
  { id: 'wp-188', category: 'Hewan & Alam', wordA: 'Banjir', wordB: 'Longsor', hint: 'Bencana alam merusak pemukiman' },
  { id: 'wp-189', category: 'Hewan & Alam', wordA: 'Tebing', wordB: 'Jurang', hint: 'Topografi alam yang curam dan terjal' },
  { id: 'wp-190', category: 'Hewan & Alam', wordA: 'Meteor', wordB: 'Komet', hint: 'Fenomena langit yang dapat tampak seperti jejak cahaya' },
  { id: 'wp-191', category: 'Hewan & Alam', wordA: 'Lumut', wordB: 'Ganggang', hint: 'Organisme hijau yang sering dijumpai di tempat basah' },

  // ==========================================
  // 4. Teknologi & Pop (30 Pasang)
  // ==========================================
  { id: 'wp-85', category: 'Teknologi & Pop', wordA: 'Instagram', wordB: 'TikTok', hint: 'Media sosial tren anak muda' },
  { id: 'wp-86', category: 'Teknologi & Pop', wordA: 'Netflix', wordB: 'YouTube', hint: 'Platform nonton video' },
  { id: 'wp-87', category: 'Teknologi & Pop', wordA: 'WhatsApp', wordB: 'Telegram', hint: 'Aplikasi chat perpesanan' },
  { id: 'wp-88', category: 'Teknologi & Pop', wordA: 'Gitar', wordB: 'Biola', hint: 'Alat musik berdawai' },
  { id: 'wp-89', category: 'Teknologi & Pop', wordA: 'Bioskop', wordB: 'Teater', hint: 'Tempat tontonan seni' },
  { id: 'wp-90', category: 'Teknologi & Pop', wordA: 'Laptop', wordB: 'Tablet', hint: 'Komputer ringkas portabel' },
  { id: 'wp-91', category: 'Teknologi & Pop', wordA: 'Headphone', wordB: 'Earphone', hint: 'Perangkat audio telinga' },
  { id: 'wp-92', category: 'Teknologi & Pop', wordA: 'Spotify', wordB: 'Joox', hint: 'Aplikasi dengar musik' },
  { id: 'wp-93', category: 'Teknologi & Pop', wordA: 'Shopee', wordB: 'Tokopedia', hint: 'Tempat belanja daring' },
  { id: 'wp-94', category: 'Teknologi & Pop', wordA: 'PlayStation', wordB: 'Xbox', hint: 'Konsol game rumahan' },
  { id: 'wp-95', category: 'Teknologi & Pop', wordA: 'Mouse', wordB: 'Touchpad', hint: 'Pengendali kursor layar' },
  { id: 'wp-96', category: 'Teknologi & Pop', wordA: 'Powerbank', wordB: 'Charger', hint: 'Pengisi baterai gawai' },
  { id: 'wp-97', category: 'Teknologi & Pop', wordA: 'Bluetooth', wordB: 'Wifi', hint: 'Koneksi nirkabel digital' },
  { id: 'wp-98', category: 'Teknologi & Pop', wordA: 'Jam Digital', wordB: 'Jam Analog', hint: 'Penunjuk waktu dengan cara tampilan berbeda' },
  { id: 'wp-99', category: 'Teknologi & Pop', wordA: 'Podcast', wordB: 'Radio', hint: 'Siaran suara obrolan' },
  { id: 'wp-100', category: 'Teknologi & Pop', wordA: 'Anime', wordB: 'Manga', hint: 'Cerita bergambar Jepang dalam bentuk tontonan atau bacaan' },
  { id: 'wp-101', category: 'Teknologi & Pop', wordA: 'Twitter', wordB: 'Threads', hint: 'Media sosial cuitan teks' },
  { id: 'wp-102', category: 'Teknologi & Pop', wordA: 'Kamera', wordB: 'Webcam', hint: 'Perekam gambar dan video' },
  { id: 'wp-103', category: 'Teknologi & Pop', wordA: 'Proyektor', wordB: 'Televisi', hint: 'Layar tampilan gambar dan video' },
  { id: 'wp-104', category: 'Teknologi & Pop', wordA: 'Desktop', wordB: 'Laptop', hint: 'Perangkat komputasi kerja pribadi' },
  { id: 'wp-105', category: 'Teknologi & Pop', wordA: 'Flashdisk', wordB: 'Kartu Memori', hint: 'Media kecil untuk menyimpan dan memindahkan data' },
  { id: 'wp-106', category: 'Teknologi & Pop', wordA: 'Speaker', wordB: 'Headset', hint: 'Alat pengeras atau pemutar suara' },
  // Tambahan Teknologi & Pop
  { id: 'wp-192', category: 'Teknologi & Pop', wordA: 'Zoom', wordB: 'Google Meet', hint: 'Aplikasi video call rapat online' },
  { id: 'wp-193', category: 'Teknologi & Pop', wordA: 'Google', wordB: 'Bing', hint: 'Mesin pencari informasi di internet' },
  { id: 'wp-194', category: 'Teknologi & Pop', wordA: 'Discord', wordB: 'Slack', hint: 'Aplikasi chat komunitas atau tim' },
  { id: 'wp-195', category: 'Teknologi & Pop', wordA: 'Grab', wordB: 'Gojek', hint: 'Aplikasi transportasi dan ojek online' },
  { id: 'wp-196', category: 'Teknologi & Pop', wordA: 'Reels', wordB: 'Shorts', hint: 'Konten video pendek di media sosial' },
  { id: 'wp-197', category: 'Teknologi & Pop', wordA: 'Google Chrome', wordB: 'Mozilla Firefox', hint: 'Aplikasi peramban untuk membuka situs web' },
  { id: 'wp-198', category: 'Teknologi & Pop', wordA: 'BTS', wordB: 'BLACKPINK', hint: 'Grup K-Pop paling populer dunia' },
  { id: 'wp-199', category: 'Teknologi & Pop', wordA: 'Harry Potter', wordB: 'Hermione', hint: 'Karakter penyihir sekolah Hogwarts' },

  // ==========================================
  // 5. Profesi & Transportasi (28 Pasang)
  // ==========================================
  { id: 'wp-107', category: 'Profesi & Transportasi', wordA: 'Dokter', wordB: 'Perawat', hint: 'Tenaga medis penyembuh' },
  { id: 'wp-108', category: 'Profesi & Transportasi', wordA: 'Polisi', wordB: 'Satpam', hint: 'Penjaga tertib dan aman' },
  { id: 'wp-109', category: 'Profesi & Transportasi', wordA: 'Kereta', wordB: 'Bus', hint: 'Transportasi darat berpenumpang banyak' },
  { id: 'wp-110', category: 'Profesi & Transportasi', wordA: 'Ojek', wordB: 'Taksi', hint: 'Angkutan penumpang antar alamat' },
  { id: 'wp-111', category: 'Profesi & Transportasi', wordA: 'Sepeda', wordB: 'Motor', hint: 'Kendaraan dua roda' },
  { id: 'wp-112', category: 'Profesi & Transportasi', wordA: 'Pesawat', wordB: 'Helikopter', hint: 'Angkutan udara bermesin' },
  { id: 'wp-113', category: 'Profesi & Transportasi', wordA: 'Guru', wordB: 'Dosen', hint: 'Pengajar di sekolah atau kampus' },
  { id: 'wp-114', category: 'Profesi & Transportasi', wordA: 'Koki', wordB: 'Juru Roti', hint: 'Profesi yang menyiapkan makanan di dapur' },
  { id: 'wp-115', category: 'Profesi & Transportasi', wordA: 'Fotografer', wordB: 'Videografer', hint: 'Perekam visual karya seni' },
  { id: 'wp-116', category: 'Profesi & Transportasi', wordA: 'Pilot', wordB: 'Kopilot', hint: 'Petugas yang mengoperasikan pesawat di kokpit' },
  { id: 'wp-117', category: 'Profesi & Transportasi', wordA: 'Pramugari', wordB: 'Pramugara', hint: 'Awak kabin yang melayani penumpang pesawat' },
  { id: 'wp-118', category: 'Profesi & Transportasi', wordA: 'Kapal', wordB: 'Perahu', hint: 'Kendaraan penjelajah perairan' },
  { id: 'wp-119', category: 'Profesi & Transportasi', wordA: 'Becak', wordB: 'Delman', hint: 'Transportasi tradisional non-mesin' },
  { id: 'wp-120', category: 'Profesi & Transportasi', wordA: 'Angkot', wordB: 'Busway', hint: 'Transportasi umum jalan raya' },
  { id: 'wp-121', category: 'Profesi & Transportasi', wordA: 'Ambulans', wordB: 'Damkar', hint: 'Kendaraan tanggap darurat' },
  { id: 'wp-122', category: 'Profesi & Transportasi', wordA: 'Hakim', wordB: 'Jaksa', hint: 'Aparat hukum persidangan' },
  { id: 'wp-123', category: 'Profesi & Transportasi', wordA: 'Kasir', wordB: 'Teller', hint: 'Petugas loket urusan uang' },
  { id: 'wp-124', category: 'Profesi & Transportasi', wordA: 'Petani', wordB: 'Pekebun', hint: 'Pekerja yang menanam dan merawat tanaman' },
  { id: 'wp-125', category: 'Profesi & Transportasi', wordA: 'Arsitek', wordB: 'Desainer', hint: 'Perancang rupa dan tata ruang' },
  { id: 'wp-126', category: 'Profesi & Transportasi', wordA: 'Aktor', wordB: 'Aktris', hint: 'Pemeran tokoh dalam film atau pertunjukan' },
  // Tambahan Profesi & Transportasi
  { id: 'wp-200', category: 'Profesi & Transportasi', wordA: 'Psikolog', wordB: 'Psikiater', hint: 'Tenaga ahli kesehatan jiwa dan mental' },
  { id: 'wp-201', category: 'Profesi & Transportasi', wordA: 'Notaris', wordB: 'Pengacara', hint: 'Profesi hukum dan dokumen resmi' },
  { id: 'wp-202', category: 'Profesi & Transportasi', wordA: 'Montir Mobil', wordB: 'Montir Motor', hint: 'Pekerja yang memperbaiki kendaraan bermotor' },
  { id: 'wp-203', category: 'Profesi & Transportasi', wordA: 'Penulis', wordB: 'Jurnalis', hint: 'Profesi merangkai kata dan berita' },
  { id: 'wp-204', category: 'Profesi & Transportasi', wordA: 'Sutradara', wordB: 'Produser', hint: 'Orang di balik layar produksi film' },
  { id: 'wp-205', category: 'Profesi & Transportasi', wordA: 'MRT', wordB: 'LRT', hint: 'Kereta listrik cepat perkotaan' },
  { id: 'wp-206', category: 'Profesi & Transportasi', wordA: 'Vespa', wordB: 'Scoopy', hint: 'Skuter yang dikenal dengan tampilan membulat' },
  { id: 'wp-207', category: 'Profesi & Transportasi', wordA: 'Bidan', wordB: 'Perawat', hint: 'Tenaga kesehatan yang membantu merawat pasien' },

  // ==========================================
  // 6. Artis & Superhero (34 Pasang)
  // ==========================================
  { id: 'wp-127', category: 'Artis & Superhero', wordA: 'Batman', wordB: 'Superman', hint: 'Pahlawan legendaris DC Comics' },
  { id: 'wp-128', category: 'Artis & Superhero', wordA: 'Spiderman', wordB: 'Deadpool', hint: 'Pahlawan lincah berkostum merah' },
  { id: 'wp-129', category: 'Artis & Superhero', wordA: 'Thor', wordB: 'Loki', hint: 'Karakter bersaudara dari Asgard' },
  { id: 'wp-130', category: 'Artis & Superhero', wordA: 'Iron Man', wordB: 'War Machine', hint: 'Pahlawan dengan baju tempur berteknologi' },
  { id: 'wp-131', category: 'Artis & Superhero', wordA: 'Hulk', wordB: 'Thanos', hint: 'Raksasa berdaya fisik dahsyat' },
  { id: 'wp-132', category: 'Artis & Superhero', wordA: 'Wolverine', wordB: 'Sabretooth', hint: 'Mutan kuat bercakar tajam penyembuh cepat' },
  { id: 'wp-133', category: 'Artis & Superhero', wordA: 'Flash', wordB: 'Sonic', hint: 'Karakter pahlawan berkecepatan kilat' },
  { id: 'wp-134', category: 'Artis & Superhero', wordA: 'Joker', wordB: 'Harley Quinn', hint: 'Tokoh komik bertema badut dari dunia Gotham' },
  { id: 'wp-135', category: 'Artis & Superhero', wordA: 'Venom', wordB: 'Carnage', hint: 'Tokoh simbiot dengan tubuh yang dapat berubah bentuk' },
  { id: 'wp-136', category: 'Artis & Superhero', wordA: 'Gundala', wordB: 'Gatotkaca', hint: 'Superhero jagoan hebat Indonesia' },
  { id: 'wp-137', category: 'Artis & Superhero', wordA: 'Aquaman', wordB: 'Poseidon', hint: 'Penguasa lautan samudra berkuasa' },
  { id: 'wp-138', category: 'Artis & Superhero', wordA: 'Batman', wordB: 'Robin', hint: 'Duo pahlawan pelindung Kota Gotham' },
  { id: 'wp-139', category: 'Artis & Superhero', wordA: 'Naruto', wordB: 'Sasuke', hint: 'Ninja legendaris Konoha' },
  { id: 'wp-140', category: 'Artis & Superhero', wordA: 'Luffy', wordB: 'Zoro', hint: 'Pendekar bajak laut Topi Jerami' },
  { id: 'wp-141', category: 'Artis & Superhero', wordA: 'Goku', wordB: 'Vegeta', hint: 'Prajurit bangsa Saiya terkuat' },
  { id: 'wp-142', category: 'Artis & Superhero', wordA: 'Raffi Ahmad', wordB: 'Baim Wong', hint: 'Selebritas Indonesia yang dikenal lewat televisi dan video' },
  { id: 'wp-143', category: 'Artis & Superhero', wordA: 'Desta', wordB: 'Vincent', hint: 'Duo presenter sahabat karib' },
  { id: 'wp-144', category: 'Artis & Superhero', wordA: 'Sule', wordB: 'Andre Taulany', hint: 'Pelawak yang dikenal lewat acara komedi televisi' },
  { id: 'wp-145', category: 'Artis & Superhero', wordA: 'Komeng', wordB: 'Cak Lontong', hint: 'Pelawak Indonesia dengan gaya humor khas' },
  { id: 'wp-146', category: 'Artis & Superhero', wordA: 'Reza Rahadian', wordB: 'Iqbaal Ramadhan', hint: 'Aktor film Indonesia' },
  { id: 'wp-147', category: 'Artis & Superhero', wordA: 'Raditya Dika', wordB: 'Ernest Prakasa', hint: 'Komika yang juga membuat karya film' },
  { id: 'wp-148', category: 'Artis & Superhero', wordA: 'Tulus', wordB: 'Judika', hint: 'Penyanyi pria bersuara emas' },
  { id: 'wp-149', category: 'Artis & Superhero', wordA: 'Raisa', wordB: 'Isyana', hint: 'Diva pop wanita bersuara merdu' },
  { id: 'wp-150', category: 'Artis & Superhero', wordA: 'Agnez Mo', wordB: 'Anggun', hint: 'Penyanyi Indonesia dengan karya internasional' },
  { id: 'wp-151', category: 'Artis & Superhero', wordA: 'Atta Halilintar', wordB: 'Thariq Halilintar', hint: 'Kakak beradik yang dikenal lewat konten video' },
  { id: 'wp-152', category: 'Artis & Superhero', wordA: 'Taylor Swift', wordB: 'Selena Gomez', hint: 'Penyanyi pop perempuan' },
  { id: 'wp-153', category: 'Artis & Superhero', wordA: 'Ronaldo', wordB: 'Messi', hint: 'Megabintang sepakbola dunia' },
  { id: 'wp-154', category: 'Artis & Superhero', wordA: 'Barbie', wordB: 'Bratz', hint: 'Karakter boneka mode dengan beragam busana' },
  { id: 'wp-155', category: 'Artis & Superhero', wordA: 'Beyonce', wordB: 'Rihanna', hint: 'Bintang diva musik pop global' },
  { id: 'wp-156', category: 'Artis & Superhero', wordA: 'Nobita', wordB: 'Suneo', hint: 'Anak sekolah dalam cerita Doraemon' },
  // Tambahan Artis & Superhero
  { id: 'wp-208', category: 'Artis & Superhero', wordA: 'Cinderella', wordB: 'Rapunzel', hint: 'Putri dongeng dengan kisah ajaib' },
  { id: 'wp-209', category: 'Artis & Superhero', wordA: 'Mickey', wordB: 'Minnie', hint: 'Karakter tikus ikonik Disney' },
  { id: 'wp-210', category: 'Artis & Superhero', wordA: 'Dilan', wordB: 'Milea', hint: 'Pasangan ikonik film romantis Indonesia' },
  { id: 'wp-211', category: 'Artis & Superhero', wordA: 'Elsa', wordB: 'Anna', hint: 'Dua kakak beradik putri dari Frozen' },

  // ==========================================
  // 7. Olahraga (12 Pasang)
  // ==========================================
  { id: 'wp-212', category: 'Olahraga', wordA: 'Basket', wordB: 'Voli', hint: 'Olahraga bola tim dalam lapangan' },
  { id: 'wp-213', category: 'Olahraga', wordA: 'Renang', wordB: 'Selam', hint: 'Olahraga di dalam air' },
  { id: 'wp-214', category: 'Olahraga', wordA: 'Tenis', wordB: 'Badminton', hint: 'Olahraga raket kok atau bola' },
  { id: 'wp-215', category: 'Olahraga', wordA: 'Tinju', wordB: 'Gulat', hint: 'Olahraga kontak fisik satu lawan satu' },
  { id: 'wp-216', category: 'Olahraga', wordA: 'Karate', wordB: 'Taekwondo', hint: 'Seni bela diri dengan pukulan dan tendangan' },
  { id: 'wp-217', category: 'Olahraga', wordA: 'Lari', wordB: 'Jalan Cepat', hint: 'Olahraga atletik menggunakan kaki' },
  { id: 'wp-218', category: 'Olahraga', wordA: 'Panjat Tebing', wordB: 'Panjat Dinding', hint: 'Kegiatan memanjat menggunakan pegangan dan pijakan' },
  { id: 'wp-219', category: 'Olahraga', wordA: 'Sepatu Roda', wordB: 'Skateboard', hint: 'Olahraga meluncur di atas roda' },
  { id: 'wp-220', category: 'Olahraga', wordA: 'Tenis Meja', wordB: 'Tenis', hint: 'Olahraga raket yang memukul bola melewati net' },
  { id: 'wp-221', category: 'Olahraga', wordA: 'Futsal', wordB: 'Sepak Bola', hint: 'Olahraga tendang bola kaki tim' },
  { id: 'wp-222', category: 'Olahraga', wordA: 'Lempar Lembing', wordB: 'Lempar Cakram', hint: 'Cabang atletik yang melempar alat sejauh mungkin' },
  { id: 'wp-223', category: 'Olahraga', wordA: 'Selancar', wordB: 'Selancar Angin', hint: 'Olahraga meluncur di air menggunakan papan' },

  // ==========================================
  // 8. Tempat & Lokasi (12 Pasang)
  // ==========================================
  { id: 'wp-224', category: 'Tempat & Lokasi', wordA: 'Mal', wordB: 'Pasar', hint: 'Tempat berbelanja berbagai kebutuhan' },
  { id: 'wp-225', category: 'Tempat & Lokasi', wordA: 'Museum', wordB: 'Galeri', hint: 'Tempat koleksi dan pameran seni sejarah' },
  { id: 'wp-226', category: 'Tempat & Lokasi', wordA: 'Masjid', wordB: 'Gereja', hint: 'Tempat beribadah umat beragama' },
  { id: 'wp-227', category: 'Tempat & Lokasi', wordA: 'Perpustakaan', wordB: 'Toko Buku', hint: 'Tempat koleksi dan membaca buku' },
  { id: 'wp-228', category: 'Tempat & Lokasi', wordA: 'Warung', wordB: 'Restoran', hint: 'Tempat makan dan minum' },
  { id: 'wp-229', category: 'Tempat & Lokasi', wordA: 'Stasiun', wordB: 'Terminal', hint: 'Tempat naik dan turun kendaraan umum' },
  { id: 'wp-230', category: 'Tempat & Lokasi', wordA: 'Bandara', wordB: 'Pelabuhan', hint: 'Tempat berangkat perjalanan jauh' },
  { id: 'wp-231', category: 'Tempat & Lokasi', wordA: 'Kolam Renang', wordB: 'Pantai', hint: 'Tempat berenang dan bermain air' },
  { id: 'wp-232', category: 'Tempat & Lokasi', wordA: 'Kebun Binatang', wordB: 'Taman Safari', hint: 'Tempat melihat beragam satwa' },
  { id: 'wp-233', category: 'Tempat & Lokasi', wordA: 'Rumah Sakit', wordB: 'Klinik', hint: 'Tempat pengobatan dan perawatan kesehatan' },
  { id: 'wp-234', category: 'Tempat & Lokasi', wordA: 'Hotel', wordB: 'Hostel', hint: 'Tempat menginap dengan fasilitas untuk pelancong' },
  { id: 'wp-235', category: 'Tempat & Lokasi', wordA: 'Sekolah', wordB: 'Kampus', hint: 'Tempat belajar dan menuntut ilmu' },
];

export const CATEGORIES = [
  'Makanan & Minuman',
  'Benda Sehari-hari',
  'Hewan & Alam',
  'Teknologi & Pop',
  'Profesi & Transportasi',
  'Artis & Superhero',
  'Olahraga',
  'Tempat & Lokasi',
] as const;

export const FAMOUS_PRESET_NAMES = [
  'Batman', 'Superman', 'Spiderman', 'Ironman', 'Deadpool',
  'Thor', 'Hulk', 'Loki', 'Joker', 'Thanos',
  'Gundala', 'Gatotkaca', 'Naruto', 'Sasuke', 'Luffy',
  'Raffi', 'Desta', 'Vincent', 'Sule', 'Andre',
  'Komeng', 'Iqbaal', 'Reza', 'Raditya', 'Tulus',
  'Raisa', 'Agnez', 'Taylor', 'Messi', 'Ronaldo'
];

export function secureRandomFloat(): number {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    return arr[0] / (0xffffffff + 1);
  }
  return Math.random();
}

const PERSONAL_WORDS_KEY = 'undercover_personal_words';

export function getStoredPersonalWords(): WordPair[] {
  try {
    const raw = localStorage.getItem(PERSONAL_WORDS_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function savePersonalWords(words: WordPair[]): void {
  try {
    localStorage.setItem(PERSONAL_WORDS_KEY, JSON.stringify(words));
  } catch (err) {
    console.error('Failed to save personal words to localStorage', err);
  }
}

export function getAllWordPairs(): WordPair[] {
  const personal = getStoredPersonalWords();
  return [...DEFAULT_WORD_PAIRS, ...personal];
}

export function selectRandomWordPair(
  categories: string[],
  usedIds: string[]
): { pair: WordPair; civilianWord: string; undercoverWord: string } {
  const all = getAllWordPairs();
  
  // Filter by categories if specified
  const filtered = categories.length > 0
    ? all.filter(p => categories.includes(p.category) || p.isCustom)
    : all;

  // Filter out used IDs
  let pool = filtered.filter(p => !usedIds.includes(p.id));
  
  // If pool exhausted, reset and reuse filtered
  if (pool.length === 0) {
    pool = filtered.length > 0 ? filtered : all;
  }

  // Pick random pair with cryptographic randomness
  const randomIndex = Math.floor(secureRandomFloat() * pool.length);
  const pair = pool[randomIndex];

  // Random swap 50/50 so wordA isn't always Civilian
  const isSwap = secureRandomFloat() > 0.5;
  const civilianWord = isSwap ? pair.wordB : pair.wordA;
  const undercoverWord = isSwap ? pair.wordA : pair.wordB;

  return { pair, civilianWord, undercoverWord };
}
