/* Başkan – yazı havuzu. Yeni haber/olay/diyalog eklemek için sadece bu dosyaya yaz. */
var CNT={};

/* ====== OLAYLAR (ziyaretçi = visit, telsiz = msg). tag: karar etiketi; rd: ilişki farkı ====== */
CNT.EVENTS=[
 {id:'m_ilk',kind:'msg',cid:'bakan_yrd',from:'Bakan yardımcısı',min:0,text:'Başkan, hayırlı olsun. Bakan bey cumartesi maçında sizi locada görmek istiyor. Hazırlıklar tamam mıdır?',
  ch:[{t:'Hazırlarız.',fx:{hukumet:4,taraftar:-1},rd:6,tag:'loca_verdi',re:'Çok iyi. Kendisine ileteceğim.',mem:'Bakanı maça davet ettin.'},
      {t:'Bu hafta olmaz.',fx:{hukumet:-4,taraftar:2},rd:-6,tag:'loca_red',re:'Anlıyorum… Not aldım.',mem:'Bakanın maç isteğini geri çevirdin.'},
      {t:'Önce yönetime danışayım.',fx:{hukumet:-1},rd:-1,tag:'loca_bekle',re:'Tabii, ama çok beklemeyin.',mem:'Bakanlığa cevabı erteledin.'}]},
 {id:'m_irena',kind:'msg',cid:'gazeteci',from:'Gazeteci Irena Malek',min:2,text:'Kulübün bilet gelirleri hakkında kaynaklarım var. Yarınki sayı için bir açıklamanız olur mu?',
  ch:[{t:'Açıklama yaparım.',fx:{yonetim:2,taraftar:1},rd:6,tag:'irena_acikla',re:'Yarınki sayıya yetiştiririm.',mem:'Gazeteciye bilet gelirleri hakkında açıklama verdin.'},
      {t:'Belgeleri size göstereyim.',fx:{yonetim:3,hukumet:-1},rd:9,tag:'irena_belge',re:'Bu çok cesurca. Yarın görüşelim.',mem:'Bilet defterini gazeteciye açtın.'},
      {t:'Yorum yok.',fx:{taraftar:-1},rd:-5,tag:'irena_susma',re:'O zaman kendi yorumumu yazarım.',mem:'Gazeteciyi cevapsız bıraktın.'}]},
 {id:'m_hoca',kind:'msg',cid:'hoca',from:'Hoca Boris Hanek',min:3,text:'Başkan, idmanlarda yorgunluk var. İki gün izin versek mi?',
  ch:[{t:'Ver.',fx:{taraftar:1,yonetim:-1},rd:4,tag:'hoca_izin',re:'Sağ olun, çocuklar toparlanır.',mem:'Hocaya iki gün izin verdin.'},
      {t:'Olmaz, maç yaklaşıyor.',fx:{yonetim:1},rd:-3,tag:'hoca_ret',re:'Emredersiniz.',mem:'Hocanın izin isteğini reddettin.'}]},
 {id:'m_rakip',kind:'msg',cid:'rakip',from:'Rakip başkan',min:4,text:'Maçtan önce kulüp lokalinde bir kahve içelim mi? Sahada sert oynarız, masada tatlı.',
  ch:[{t:'Olur.',fx:{yonetim:1},rd:7,tag:'kahve_evet',re:'Cuma akşamı o zaman.',mem:'Rakip başkanla kahveye söz verdin.'},
      {t:'Gerek yok.',fx:{},rd:-4,tag:'kahve_hayir',re:'Peki. Sahada görüşürüz.',mem:'Rakip başkanın davetini reddettin.'}]},
 {id:'v_sapkali',kind:'visit',who:'Şapkalı yabancı',min:3,text:'“Dostlarımız bu sezon size yardımcı olmak istiyor. Karşılığında… küçük bir iyilik.”',
  ch:[{t:'Dinle',fx:{mafya:6,hukumet:-4,para:60000},tag:'sapkali_dinle',mem:'Şapkalı adamın teklifini dinledin.'},
      {t:'Kapıdan çevir',fx:{mafya:-6,hukumet:2},tag:'sapkali_kov',mem:'Şapkalı adamı kapıdan çevirdin.'},
      {t:'Yönetim kuruluna bırak',fx:{yonetim:-2,mafya:1},tag:'sapkali_kurul',mem:'Teklifi yönetim kuruluna havale ettin.'}]},
 {id:'v_otobus',kind:'visit',who:'Taraftar grubu temsilcisi',min:4,text:'“Deplasman otobüsleri için yardım istiyoruz, başkan. Yoksa tribün yarı boş kalır.”',
  ch:[{t:'Hepsini öde (−50.000)',fx:{taraftar:5,para:-50000},tag:'otobus_tam',mem:'Taraftar grubuna otobüs parası verdin.'},
      {t:'Yarısını öde (−25.000)',fx:{taraftar:2,para:-25000},tag:'otobus_yarim',mem:'Taraftara yarım destek verdin.'},
      {t:'Reddet',fx:{taraftar:-5},tag:'otobus_ret',mem:'Taraftar grubunun otobüs isteğini reddettin.'}]},
 {id:'v_fabrika',kind:'visit',who:'Fabrika müdürü',min:6,text:'“İşçilerimize toplu bilet alırsak forma sponsorluğunda indirim bekleriz.”',
  ch:[{t:'Anlaş (+40.000)',fx:{para:40000,hukumet:2},tag:'fabrika_anlas',mem:'Fabrika ile toplu bilet anlaşması yaptın.'},
      {t:'Pazarlık et',fx:{para:20000},tag:'fabrika_pazarlik',mem:'Fabrika müdürüyle pazarlık yaptın.'},
      {t:'Geri çevir',fx:{yonetim:-2},tag:'fabrika_ret',mem:'Fabrika müdürünü geri çevirdin.'}]},
 {id:'v_kurul',kind:'visit',who:'Yönetim kurulu üyesi',min:8,text:'“Başkan, mali tablo konusunda üyeler endişeli. Bir açıklama yapmalısınız.”',
  ch:[{t:'Ayrıntılı rapor ver',fx:{yonetim:5},tag:'kurul_rapor',mem:'Yönetim kuruluna rapor sundun.'},
      {t:'Kısaca geç',fx:{yonetim:1},tag:'kurul_kisa',mem:'Yönetim kuruluna kısa açıklama yaptın.'},
      {t:'Tartışmayı kapat',fx:{yonetim:-5},tag:'kurul_kapat',mem:'Yönetim kurulu tartışmasını kestin.'}]},
 {id:'v_stat',kind:'visit',who:'Bakanlık yetkilisi',min:6,text:'“Yeni tribün projesi için kulüplerden destek bekleniyor. Katkınız not edilecek.”',
  ch:[{t:'Bağış yap (−80.000)',fx:{hukumet:5,para:-80000},tag:'stat_bagis',mem:'Stat projesine bağış yaptın.'},
      {t:'Bütçemiz dar',fx:{hukumet:-2},tag:'stat_dar',mem:'Stat projesine bütçe bahanesiyle destek vermedin.'}]},
 /* takip olayları */
 {id:'m_loca_kirgin',kind:'msg',cid:'bakan_yrd',from:'Bakan yardımcısı',after:{tag:'loca_red',gap:[4,7]},text:'Bakan bey kırgın. Yeniden düşünmeniz iyi olur.',
  ch:[{t:'Özür dilerim, loca hazır.',fx:{hukumet:4,yonetim:-1},rd:6,tag:'loca_ozur',re:'Bunu duyduğuna sevindim.',mem:'Bakandan özür dileyip locayı açtın.'},
      {t:'Kararım bu.',fx:{hukumet:-5,taraftar:3},rd:-7,tag:'loca_diren',re:'Sonuçlarını göreceksiniz.',mem:'Bakanlığa karşı kararında diretin.'}]},
 {id:'m_stat_katki',kind:'msg',cid:'bakan_yrd',from:'Bakan yardımcısı',after:{tag:'loca_verdi',gap:[4,7]},text:'Bakan bey locadan çok memnun kaldı. Stat projesi için küçük bir “katkı payı” bekliyoruz.',
  ch:[{t:'Katkı payını öde (−80.000)',fx:{hukumet:5,para:-80000},rd:6,tag:'stat_bagis',re:'Kayıtlara geçti, teşekkürler.',mem:'Stat projesine katkı payı ödedin.'},
      {t:'Bütçemiz dar.',fx:{hukumet:-2},rd:-3,tag:'stat_dar',re:'Anlıyoruz. Bunu da not ederiz.',mem:'Stat katkı payını ödemedin.'}]},
 {id:'m_mafya_borc',kind:'msg',cid:'mafya',from:'Kara Dimitri',after:{tag:'sapkali_dinle',gap:[3,5]},text:'Dostlarımız sana yardım etti. Şimdi sıra sende: cumartesi maçında kaleciyle bir konuşma gerekiyor.',
  ch:[{t:'Konuşurum.',fx:{mafya:6,hukumet:-5},rd:6,tag:'sike_kabul',re:'Akıllı adamsın.',mem:'Mafyanın şike isteğini kabul ettin.'},
      {t:'Bu işe girmem.',fx:{mafya:-8},rd:-8,tag:'sike_ret',re:'Bunu unutmayacağız.',mem:'Mafyanın şike isteğini reddettin.'},
      {t:'Biraz zaman ver.',fx:{mafya:-2},rd:-2,tag:'sike_bekle',re:'Zaman pahalıdır, başkan.',mem:'Mafyaya cevap için zaman istedin.'}]},
 {id:'m_mafya_tehdit',kind:'msg',cid:'mafya',from:'Kara Dimitri',after:{tag:'sapkali_kov',gap:[3,6]},text:'Nezaketini unutmadık. Bu şehirde nezaket pahalıdır.',
  ch:[{t:'Korkmuyorum.',fx:{mafya:-5,taraftar:2},rd:-6,tag:'mafya_diren',re:'Görürüz.',mem:'Mafya tehdidine meydan okudun.'},
      {t:'Bir yanlış anlaşılma olmuş.',fx:{mafya:3,yonetim:-2},rd:4,tag:'mafya_ozur',re:'Bu sefer geçiyoruz.',mem:'Mafyaya yumuşak davrandın.'}]},
 {id:'m_irena2',kind:'msg',cid:'gazeteci',from:'Gazeteci Irena Malek',after:{tag:'irena_susma',gap:[6,9]},text:'Bu hafta kulübün sponsor ilişkileri hakkında bir yazı hazırlıyorum. Bana kapıyı kapatmamanız iyi olur.',
  ch:[{t:'Seninle konuşurum.',fx:{yonetim:1},rd:7,tag:'irena_konus',re:'Teşekkürler. Kahve benden.',mem:'Gazeteciyle barışıp konuşmayı kabul ettin.'},
      {t:'Yazarsan yazarsın.',fx:{yonetim:-2,taraftar:-1},rd:-7,tag:'irena_yazma',re:'Yazacağım.',mem:'Gazeteciye meydan okudun.'}]},
 {id:'m_grup',kind:'msg',cid:'mafya',from:'Taraftar grubu',after:{tag:'otobus_ret',gap:[5,8]},text:'Başkan, gruplar bu cumartesi yönetim kurulu önünde pankart açacak. Yazıyı değiştirmek isterseniz bir yol var.',
  ch:[{t:'Gelin konuşalım.',fx:{taraftar:3,para:-20000},rd:0,tag:'grup_uzlas',re:'Kapıdayız.',mem:'Taraftar gruplarıyla uzlaşmaya gittin.'},
      {t:'Pankartı açın.',fx:{taraftar:-4,yonetim:-2},rd:0,tag:'grup_pankart',re:'Anlaşıldı.',mem:'Taraftar grubunun pankart tehdidini umursamadın.'}]},
 {id:'m_eskihakem',kind:'msg',cid:'eskihakem',from:'Eski hakem Lazar Brenk',after:{tag:'sike_kabul',gap:[2,4]},text:'Duydum ki bazı işlere girmişsin. Cumartesi düdük çalacak arkadaşım benim eski öğrencim.',
  ch:[{t:'Ne istersin?',fx:{mafya:2,hukumet:-3,para:-30000},rd:5,tag:'hakem_zarf',re:'Zarf yeter. Gerisi bende.',mem:'Eski hakemle hakem zarfı konuşmaya başladın.'},
      {t:'Dalmıyorum.',fx:{hukumet:2},rd:-3,tag:'hakem_ret',re:'Sen bilirsin.',mem:'Eski hakemin teklifini geri çevirdin.'}]}
];

/* ====== GAZETEDE HİKÂYE TEPKİLERİ: bir etiket oluşunca, gap günü sonra haber çıkar ====== */
CNT.REACT=[
 {id:'r_loca_v',need:'loca_verdi',gap:[1,2],cat:'ana',prio:3,h:'Bakanlık locası dolu: yetkililer maçı ayakta izledi',b:'Spor camiasının tanıdık yüzleri protokol tribününde buluştu. Sıradan tribünde ise “locada kimse oturmuyor, hep ayakta” esprisi dolaşıyor.'},
 {id:'r_loca_r',need:'loca_red',gap:[1,2],cat:'ana',prio:3,h:'Boş kalan loca konuşuluyor: “Tribünde kimin yeri yok?”',b:'Kulüp başkanının bakanlık davetine verdiği cevap spor kulislerinde birkaç gün konuşulacağa benziyor. Resmî bir açıklama yok.'},
 {id:'r_loca_b',need:'loca_bekle',gap:[2,3],cat:'sinir',h:'Loca meselesi sessizce bekliyor',b:'Kulüpten “yönetime danışıyoruz” cevabı geldi. Bekleyen kapı, genellikle sabırsız yetkili demektir.'},
 {id:'r_loca_ozur',need:'loca_ozur',gap:[1,2],cat:'mag',h:'Kulüp başkanı bakanlıkla barıştı',b:'Lokalde fısıldanan hikâyeye göre bir telefon, bir özür ve bir loca yetti.'},
 {id:'r_loca_diren',need:'loca_diren',gap:[1,3],cat:'ana',prio:3,h:'Kulüp başkanı bakanlığa kafa tuttu',b:'Çevreler, bu duruşun taraftarda karşılık bulacağını, bakanlıkta ise unutulmayacağını söylüyor.',fx:{hukumet:-2}},
 {id:'r_stat_b',need:'stat_bagis',gap:[3,5],cat:'eko',h:'Yeni tribün için temel atıldı; bağışçılar arasında kulübümüz de var',b:'Şantiyede ilk kepçe vurulurken konuşmacılar “spor, halkın sağlığıdır” dedi. Bağış listesi bilerek kısa tutuldu.'},
 {id:'r_stat_d',need:'stat_dar',gap:[3,6],cat:'eko',h:'Stat projesinde “bütçe sorunu”: işçiler şantiyede bekliyor',b:'Bazı kulüplerin bağışlarını geciktirdiği iddia edildi. Bakanlık isim vermedi; ama isim vermemek de bir isimdir.'},
 {id:'r_sapkali_d',need:'sapkali_dinle',gap:[2,4],cat:'ana',prio:4,h:'Limanda gece buluşmaları: şapkalı yabancılar kulüp çevresinde',b:'Bekçiler, geceleri iki araçlık bir konvoyun spor kulübü sokaklarında gezindiğini bildirdi. Kulüpten kimse yorum yapmadı.',fx:{hukumet:-1}},
 {id:'r_sapkali_k',need:'sapkali_kov',gap:[1,3],cat:'mag',h:'Kulüp kapısında şapka: kimse içeri alınmadı',b:'Görgü tanıklarına göre koyu paltolu bir adam başkanlık odasına girmek istedi, nezaketle geri çevrildi.'},
 {id:'r_sapkali_ku',need:'sapkali_kurul',gap:[2,4],cat:'sinir',h:'Yönetim kurulu “gizli teklif” toplantısı yaptı',b:'Toplantı tutanağı açıklanmadı. Bir üye “her teklif bir fatura getirir” dedi.'},
 {id:'r_sike_k',need:'sike_kabul',gap:[3,6],cat:'ana',prio:5,h:'Hakem odasında hareketli dakikalar: Federasyon inceleme başlattı',b:'Maç öncesi kimlerin kimlerle konuştuğuna dair söylentiler artıyor. Federasyon “sadece rutin” diyor, ama kimse rutin gibi davranmıyor.',fx:{hukumet:-2,yonetim:-1}},
 {id:'r_sike_r',need:'sike_ret',gap:[2,4],cat:'mag',h:'Kaleciye gizemli telefon: “Biri bir şey söyledi” dedi',b:'Genç kaleci mikrofonlara “her şey yolunda” dedi, gözleri ise tersini söylüyordu.'},
 {id:'r_mafya_d',need:'mafya_diren',gap:[2,4],cat:'ana',prio:4,h:'Kulüp tesisinde gece alarmı: soruşturma açıldı',b:'Güvenlik kameraları iki kişiyi kaydetti. Savcılık “şimdilik kasıt yok” dedi; bu “henüz” anlamına gelebilir.',fx:{yonetim:-2}},
 {id:'r_irena_a',need:'irena_acikla',gap:[1,2],cat:'ana',prio:3,h:'Başkan konuştu: “Biletler halkın, defter açık”',b:'Irena Malek’in köşesinde yayımlanan röportajda başkan, gelirlerin kulüp yatırımlarına gittiğini söyledi. Okurlardan çoğu şaşırdı: bir başkan konuşabiliyormuş.'},
 {id:'r_irena_b',need:'irena_belge',gap:[1,3],cat:'ana',prio:4,h:'Bilet defteri açıldı: şeffaflık sınavı',b:'Kulüp muhasebesi gazetecilere kapısını açtı. Muhalefet “gösteri” diyor, taraftar ise gelir kalemlerini okumaya doymuyor.'},
 {id:'r_irena_s',need:'irena_susma',gap:[1,3],cat:'ana',prio:3,h:'Başkan sustu, söylentiler konuştu',b:'Bilet gelirleri üzerine yorum yapılmaması, spor kamuoyunda soru işaretlerini artırdı.',fx:{taraftar:-1}},
 {id:'r_otobus_t',need:'otobus_tam',gap:[1,3],cat:'mag',h:'Deplasmana on iki otobus: tribün kızıla boyandı',b:'Gruplar kulübün yardımı için teşekkür pankartı bile açtı. Pankart küçüktü, teşekkür büyük.'},
 {id:'r_otobus_y',need:'otobus_yarim',gap:[1,3],cat:'mag',h:'Yarım yardım, yarım yol: taraftar otobüsleri doluydu ama azdı',b:'Yirmi kişi ayakta seyahat etti. “Yine de gittik” dedi biri.'},
 {id:'r_otobus_r',need:'otobus_ret',gap:[1,3],cat:'ana',prio:3,h:'Taraftar deplasmana yürüdü: “Otobüs yok, biz varız”',b:'Üç gün süren yürüyüş, yol boyunca köylülerden ekmek ve çay görürken kulüp yönetimine ağır eleştiriler getirdi.',fx:{taraftar:-1}},
 {id:'r_fabrika',need:'fabrika_anlas',gap:[2,4],cat:'eko',h:'Fabrikadan tribüne iki bin işçi',b:'Vardiya çıkışında kurulan sıra stadyuma kadar uzadı. Müdür “kültür ve spor yatırımdır” dedi; bu cümle basılı toplantı tutanağına geçti.'},
 {id:'r_kurul_r',need:'kurul_rapor',gap:[1,3],cat:'eko',h:'Kulüp bilançosu açıklandı: borç faizi ilk kez bu kadar net',b:'Yönetim kurulu raporu öğrenciler bile okudu. “Okunabilir bilanço” diye bir türün varlığı şaşırttı.'},
 {id:'r_kurul_k',need:'kurul_kapat',gap:[1,3],cat:'ana',prio:3,h:'Yönetim kurulunda ayrılık sesleri',b:'Bir üye toplantıdan çıkarken “konuşmak istedik” dedi. Cümle yarım kaldı, gazeteciler tamamladı.',fx:{yonetim:-1}},
 {id:'r_kahve',need:'kahve_evet',gap:[1,3],cat:'mag',h:'İki başkan lokalde buluştu: çaylar soğumadı',b:'Garsonlar iki masanın arasında maç yorumu bile yaptı. Sonuç: dostluk, derbi sonrasına kadar.'},
 {id:'r_hakem_z',need:'hakem_zarf',gap:[2,4],cat:'ana',prio:5,h:'Hakem komitesinde “beklenmedik değişiklik”',b:'Cumartesi maçı için atanan hakem son anda değişti. Komite “planlama nedeniyle” dedi.',fx:{hukumet:-2}},
 {id:'r_grup_p',need:'grup_pankart',gap:[1,2],cat:'ana',prio:4,h:'Yönetim kurulu önünde pankart: “Tribün sizi izliyor”',b:'Güvenlik güçleri müdahale etmedi. Pankart akşama kadar kaldı, fotoğrafı sabaha kadar.',fx:{taraftar:-1}},
 {id:'r_grup_u',need:'grup_uzlas',gap:[1,3],cat:'mag',h:'Taraftar grupları yönetimle çay içti',b:'Çayın bedelini kim ödedi sorusu hâlâ cevapsız; ama pankart indi.'},
 {id:'r_kale_zam',need:'kale_zam',gap:[1,2],cat:'ana',prio:3,h:'Kale arkasına zam: “Biletimiz pahalı” pankartı açıldı',b:'Kulübün en gürültülü tribünü bu hafta ilk kez sessiz kaldı. Pankart sonradan indirildi; ama fotoğrafı sabaha kadar elden ele dolaştı.'},
 {id:'r_kale_ucuz',need:'kale_ucuz',gap:[1,2],cat:'mag',h:'Kale arkası kapış kapış: ucuz bilet tribünü doldurdu',b:'Gişe önündeki kuyruk maç başlamadan bir saat önce stadın köşesini dönmüştü. Biri “halkın biletine halk gelir” dedi.'},
 {id:'r_bos',need:'bos_tribun',gap:[1,2],cat:'ana',prio:3,h:'Tribünler yarı boş: “Bilet fiyatlarını kim belirliyor?”',b:'Gişe görevlileri yarım kalan kuyruğu sayarken kulüp yönetimi “maç saati sorunuydu” dedi. Kimse inanmadı, kimse bunu yazmadı; sadece bu gazete yazdı.'},
 {id:'r_dolu',need:'dolu_tribun',gap:[1,2],cat:'mag',h:'Stat doldu taştı: ayakta duracak yer bile kalmadı',b:'Gişe kuyruğu maç saatine kadar sürdü. Biletini son anda bulanlar “bu sefer şans bizdeydi” dedi.'}
];

/* ====== DURUM UYARILARI ====== */
CNT.WARN=[
 {id:'mafya',cond:function(S){return S.stats.mafya>=60},title:'MAHALLE FISILTISI',v:[
  {h:'Savcılık kulüp hesaplarıyla ilgileniyor',b:'Kulüp çevresinde “yabancı sermaye” söylentileri artıyor. Birkaç yetkili “kulüp temiz mi?” diye sormaya başladı.'},
  {h:'Limanda gece sevkiyatları ve spor kulüpleri',b:'Sevkiyatın ne taşıdığı bilinmiyor; kime teslim edildiği ise herkesçe biliniyormuş gibi davranılıyor.'},
  {h:'“Dostlar” kulüplerde yeniden görünür oldu',b:'Spor camiasında sözcük yasak olmasa da herkes ağzını sakınıyor.'}]},
 {id:'hukumet',cond:function(S){return S.stats.hukumet<=35},title:'RESMÎ KAYNAKLAR',v:[
  {h:'Bakanlık, kulüplerin “uyum” raporunu istiyor',b:'Bazı kulüplerin dosyaları daha kalın. Kalın dosya, kalın bir soru işaretidir.'},
  {h:'Tasfiye listesinde kulüp başkanı adı geçmeye başladı',b:'Resmî makamlar yalanlamadı; yalanlamak da gerekmedi.'},
  {h:'Kulübe gelen resmî yazılar arttı',b:'Her yazının kâğıdı biraz daha ince, sesi biraz daha kalın.'}]},
 {id:'taraftar',cond:function(S){return S.stats.taraftar<=35},title:'TRİBÜNDEN',v:[
  {h:'Tribünde sessizlik: sloganlar kayboldu',b:'Maç boyunca tek bir tezahürat duyulmadı. Bu, bağırmaktan daha yüksek sesli bir mesaj.'},
  {h:'Taraftar grupları “yönetime güvenmiyoruz” dedi',b:'Bildiri kulüp lokalinin kapısına asıldı, iki saat sonra indirildi, ama fotoğrafı dolaşıyor.'},
  {h:'Bilet satışları düşüşte',b:'Gişe önündeki kuyruk kısaldı; kuyruğa karşın kafelerdeki sohbet uzadı.'}]},
 {id:'yonetim',cond:function(S){return S.stats.yonetim<=35},title:'YÖNETİM KURULU',v:[
  {h:'Kulüpte güven oylaması söylentisi',b:'Üyelerden biri “sandık yakın” dedi. Başkan odasındaki ışık geç saatlere kadar yandı.'},
  {h:'Yönetim kurulu toplantıları “olağanüstü” sıfatını kazandı',b:'Haftada iki toplantı yapılan bir kulüpte, ya çok iş vardır ya da çok sorun.'},
  {h:'Üyeler arasında “başkan kim olsa daha iyi?” tartışması',b:'Kulüp lokalinde oy pusulaları şakayla, şaka ise ciddiyetle karıştı.'}]},
 {id:'kasa',cond:function(S){return S.money<300000},title:'KASADAN',v:[
  {h:'Kulüp kasasında kırmızı alarm',b:'Maaş günü yaklaşıyor. Muhasebe müdürü “bu ay biraz yaratıcı olacağız” dedi.'},
  {h:'Alacaklılar kulüp kapısında sıraya girdi',b:'Sıranın başındaki ekmek fırını, sonundaki ise ismini vermek istemedi.'},
  {h:'Kulüp borç faizi için ek süre istedi',b:'Banka, ilk kez “kulübünüz ne zaman kazanacak?” diye sordu.'}]},
 {id:'seri',cond:function(S){return (S.lossRun||0)>=3},title:'SAHA',v:[
  {h:'Üç maçtır kazanamayan kulüpte hoca koltuğu sallanıyor',b:'Yönetim “sabır” diyor. Sabrın faizi ise belirsiz.'},
  {h:'Mağlubiyet serisi: tribünden yuhalar',b:'Maçın sonunda futbolcular sahada beş dakika kaldı; soyunma odasının kapısı kapalıydı.'}]},
 {id:'sike',cond:function(S){return S.flags.sike_kabul!=null&&S.day-S.flags.sike_kabul<20},title:'KULİSTEN',v:[
  {h:'“O maçı biliyoruz” diyen anonim mektup',b:'Mektup federasyon kapısına bırakılmış. Federasyon, mektubun varlığını doğrulamadı ama yok da saymadı.'},
  {h:'Gazeteciler arasında “şike” sözü ilk kez yüksek sesle',b:'Bir muhabir, “hangi maç?” sorusuna “hepsi aynı maç” diye cevap verdi.'}]}
];

/* ====== HABER HAVUZLARI ====== */
CNT.POOL={
 gundem:[
  {h:'Merkez Komitesi yeni beş yıllık kalkınma planını açıkladı',b:'Plan, ağır sanayi ve spor tesislerine ayrılan payı artırıyor. Kulüp başkanlarının da kendi bölgelerinde “örnek yatırım” göstermesi bekleniyor.'},
  {h:'Bakanlık tribünlerde düzen için yeni yönetmelik hazırlıyor',b:'Taslağa göre pankart ve bayraklar önceden onaya sunulacak. Taraftar grupları tepkili; bazı kulüpler itiraz dilekçesi hazırlıyor.'},
  {h:'Federasyon hakem atamalarında yeni sisteme geçiyor',b:'Atamalar artık merkezden kura ile yapılacak. Yöneticiler uygulamanın şeffaflık getireceğini mi, yeni kapılar mı açacağını tartışıyor.'},
  {h:'Kulüplere “mali disiplin” denetimi başlıyor',b:'Maliye müfettişleri bu hafta başkent kulüplerinden başlayarak defterleri inceleyecek. Borç faizi ve sponsor gelirleri özellikle mercek altında.'},
  {h:'“Futbol halkın birliğidir” kampanyası yeni afişlerle sürüyor',b:'Fabrikalarda ve kooperatiflerde toplu maç bileti dağıtılıyor. Kampanyanın maliyetini kulüplerin üstlenmesi isteniyor.'},
  {h:'Gençlik Birliği stat temizliğine çağırdı',b:'Cumartesi sabahı binlerce genç tribün temizliğine katılacak. Süpürge ve çay ücretsiz.'},
  {h:'Spor Bakanlığı’nda yeni daire: “Kulüp Ahlak Kurulu”',b:'Kurulun görevleri henüz netleşmedi. Kimse görevleri öğrenmek için de acele etmiyor.'},
  {h:'Parti il toplantılarında futbol gündemi',b:'Delegeler, “maç günü işçi bayramı olsun” önergesini oybirliğiyle kabul etti. Bu hafta oy sayımı da kısa sürdü.'},
  {h:'Radyoda spor yayını için yeni saat düzeni',b:'Cumartesi maçları artık canlı, pazar özetleri gece yarısı verilecek. Sunucular “uykusuzluk de bir sporu” diyor.'},
  {h:'Kıta Federasyonu toplantısı için Drazovya heyeti belli oldu',b:'Heyette üç kulüp başkanı yer alıyor. Seçim kriteri açıklanmadı; ama listeye bakınca tahmin etmek zor değil.'}],
 eko:[
  {h:'Kooperatif mağazalarında ekmek kuyrukları kısaldı',b:'Dağıtım saatleri uzatılınca sabah kuyrukları yarıya indi; et tezgâhlarında ise bekleyiş sürüyor.'},
  {h:'Liman işçileri yüzde dört zam talep etti',b:'Sendika temsilcileri taleplerini Çalışma Bakanlığı’na iletti. Cevap haftaya bekleniyor.'},
  {h:'Kamu bankası spor kulüplerine düşük faizli kredi sundu',b:'Paketten yararlanmak için son üç yılın bilançosu istendi. Bilanço “okunabilir” olmak zorunda değil, ama imzalı olmalı.'},
  {h:'Kış öncesi kömür stokları için seferberlik ilan edildi',b:'Maden havzalarında vardiyalar artırıldı; evlere dağıtım kasımda başlayacak.'},
  {h:'Ardevra’dan makine ithalatı artıyor',b:'Dış Ticaret Kurumu, tezgâh ve pres alımlarının bu yıl yüzde on iki arttığını açıkladı.'},
  {h:'Maden ocaklarında üretim hedefi aşıldı',b:'Kaldren havzasında hedef iki ay erken tamamlandı ve “emek zaferi” diye kutlandı.'},
  {h:'Dış borç taksiti bu ay da zamanında ödendi',b:'Maliye Bakanlığı rezervlerin “güvenli seviyede” olduğunu belirtti. Uzmanlar temkinli.'},
  {h:'Sanayi sitelerinde elektrik kesintileri azaldı',b:'Yeni trafo istasyonu devreye girdi; fabrikalar gece vardiyasına dönmeye başladı.'},
  {h:'Pazarda patates fiyatı düştü, soğan yükseldi',b:'Hâl Komitesi, mevsimlik dalgalanmanın birkaç hafta süreceğini söylüyor.'},
  {h:'Tren seferleri yakıt tasarrufu için azaltılıyor',b:'Maç günlerinde ek vagon konulması için federasyon girişimde bulundu.'},
  {h:'Kamu çalışanlarına yılbaşı ikramiyesi müjdesi',b:'İkramiyenin yarısı kupon, yarısı nakit ödenecek. Kuponlar yalnızca kooperatif mağazalarında geçerli.'},
  {h:'Dokuma fabrikasında yeni forma hattı kuruldu',b:'Hat, kulüplere satılacak taraftar atkılarını da üretecek; ilk parti kırmızı-siyah.'},
  {h:'Kayıt dışı ekonomiye karşı “beyaz çarşı” kampanyası',b:'Müfettişler pazar yerlerini denetliyor. Esnaf kayıt dışı satışın “ekmek parası” olduğunu söylüyor.'},
  {h:'Hükümet, ithal kahveye kota koydu',b:'Kahvehanelerde “yarım fincan” uygulaması başladı; müşteriler tepkili, çay satışları rekor kırdı.'},
  {h:'Başkent metrosunun ikinci hattı için kazı başladı',b:'Proje 1986’ya kadar bitecek; stat hattı da planda. Bu söz üç yıldır veriliyor.'},
  {h:'Tarım kooperatiflerinde hasat rekoru',b:'Narev ve Soreth bölgesinde buğday verimi geçen yılın yüzde sekiz üzerinde.'},
  {h:'Kıtlık söylentilerine Ticaret Bakanlığı’ndan yalanlama',b:'“Depolar dolu” diyen bakanlık, söylentiyi yayanlar hakkında soruşturma başlattı.'},
  {h:'Stat bilet fiyatları sezon boyunca sabit',b:'Federasyon artış yapılmayacağını duyurdu. Kulüpler gelir kaybından, taraftar ise sabit fiyattan memnun.'},
  {h:'Bakır fiyatları kıta piyasalarında yükselişte',b:'Maden ihracatçıları yılı kârla kapatma umudunda.'},
  {h:'Velkarya mallarına ek gümrük denetimi',b:'Sınırdaki kamyon sırası üç kilometreye ulaştı. Şoförler “çay içiyoruz” diyor, çaylar da bitiyor.'}],
 sinir:[
  {h:'Velkarya sınırında devriye çatışması iddiası',b:'İki taraf da karşı tarafı suçladı; Savunma Bakanlığı olayı “provokasyon” olarak niteledi.'},
  {h:'Sınır birlikleri tatbikatı yarın başlıyor',b:'Tatbikat alanında yasak bölge ilan edildi; köylülere hayvanlarını bağlı tutmaları tavsiye edildi.'},
  {h:'Velkarya Dışişleri, Drazovya büyükelçisini bakanlığa çağırdı',b:'Çağrı gerekçesi açıklanmadı. Büyükelçi “çay içmeye gittim” dedi.'},
  {h:'Sarmovia sınırında yabancı keşif uçağı görüldü',b:'Hava savunma birimleri alarma geçti. Uçak yirmi dakika sonra sınırın öbür tarafına döndü.'},
  {h:'Ortak sınır istasyonunda iki casus yakalandı',b:'Biri gazeteci kimliği taşıyordu, ikisi de “turist” olduğunu iddia etti. Rehber kitapları yoktu.'},
  {h:'Dacrenya ile gümrük anlaşması imzalandı, Velkarya itiraz etti',b:'Velkarya basını anlaşmayı “kardeşlik tuzağı” diye niteledi.'},
  {h:'Kıta hükümetleri gerginliği azaltmak için gizli toplantıda buluştu',b:'Toplantının yeri ve saati açıklanmadı; yalnız yemek menüsü sızdırıldı: üç çeşit çorba.'},
  {h:'Sınır köylerinde yasak bölge genişletildi',b:'Çobanlara “yeni çizgi” ve haritalar dağıtıldı; ancak harita ile arazi arasındaki fark çobanların keyfine bırakıldı.'},
  {h:'Radyoda karıştırıcı devrede: sınır ötesi yayınlar kesildi',b:'Velkarya radyoları Drazovya’ya yayın yapamıyor, Drazovya halkı ise zaten bir şey duymadığını söylüyor.'},
  {h:'Valestran elçisi Spor Bakanı ile futbol konuştu',b:'Elçi görüşmeden “sporun sınırı yoktur” diyerek çıktı. Bakan “ama sınır var” diye ekledi.'},
  {h:'Kıta Federasyonu: “Politik pankartlar yasak”',b:'Karar, Drazovya ile Velkarya taraftarlarını en çok ilgilendiriyor; her iki taraf da pankartlarını “politik değil” diye savunuyor.'},
  {h:'Gece yarısı sınır şeridinde sirenler çaldı',b:'Sirenler yarım saat sonra kapatıldı. Neden çaldığı, nedense açıklanmadı.'},
  {h:'Tahıl sevkiyatı sınırda bir gün bekletildi',b:'Velkarya gümrük memurlarının “evrak eksiği” iddiası yarın karşılıklı notayla cevaplanacak.'},
  {h:'Sınır fenerlerinde ışık oyunları',b:'Velkarya karakolunda gece boyunca fenerler yandı söndü. Drazovya tarafı bunu “selam” sayıp cevap vermedi.'},
  {h:'Sarmovia ile Dacrenya’da “Drazovya dostluk haftası”',b:'Sokaklara kırmızı bayraklar asıldı. Bayraklar rüzgârda aynı yöne dönüyordu; bu bir tesadüf değil, özenli bir ayardı.'},
  {h:'Ardevra basını: “Kıtadaki soğuk savaş futbola sızdı”',b:'Gazeteler Velkarya–Drazovya maçlarında kullanılan dili inceledi. En sık geçen kelime: “bedel”.'}],
 mag:[
  {h:'Ünlü kaleci kulüp lokalinde görüldü: “Antrenmanlar zor”',b:'Kaleci eldivenlerini lokal kapısına asıp çay istedi.'},
  {h:'Eski kaptan anılarını anlattı: “Bizim zamanımızda tribün susmazdı”',b:'Röportajın sonunda kaptan, formanın kendi kalbine yetmediğini ekledi.'},
  {h:'Başkentte yeni sinema açıldı, ilk gösterim futbol belgeseli',b:'Salon dolu. Perde açılırken müzik çalarken de ayağa kalkıldı; sonra herkes oturdu çünkü film başladı.'},
  {h:'Radyoda spor programı sunucusu değişti',b:'Yeni sunucu daha sakin; dinleyiciler ise eskisinin kızgınlığını özledi.'},
  {h:'Kadınlar Birliği futbol kupası düzenliyor',b:'Kupanın adı “Anneler Kupası”. Kazanan takıma gülden yapılmış bir top verilecek.'},
  {h:'Lokallerde dedikodu: Bir başkan “kararını verdi”',b:'Hangi başkan, hangi karar? Kimse bilmiyor ama herkes bildiği için susuyor.'},
  {h:'Kazanan kaptan şiir yazdı: “Atkımda memleket kokusu var”',b:'Şiirin ikinci dörtlüğü hakeme ayrılmış. Üçüncüsü yazılmamış, çünkü hakem yazdırmamış.'},
  {h:'Futbolcu eşleri Kooperatif Balosu’nda toplandı',b:'Balo, sezonun en gürültülü gecesi olarak kayda geçti. Kimse hakemleri çağırmadı.'},
  {h:'Genç bir taraftar şarkı yaptı: “Pazar Ligi”',b:'Radyo şarkıyı reddetti, tribün ise ezberledi.'},
  {h:'Kulüp aşçısına “yılın emektarı” ödülü',b:'Aşçı ödülü alırken “tuzu az koydum” dedi. Salon alkışladı, çünkü herkes anlamıştı.'},
  {h:'Hakem Brenk’in eski formaları açık artırmada',b:'Fiyatlar beklenenin altında kaldı. Alıcı çıkmadıkça “evrak” diyorlar.'},
  {h:'Futbol müzesinde yeni sergi: “Kırmızı Çim”',b:'İlk günden kuyruk. Girişte ayakkabıların çıkarılması gerektiği yazıyordu, kimse yazıyı okumadı.'}],
 ilan:[
  {h:'Narven Fabrikası: İşçinin Gururu, Halkın Kazancı.'},
  {h:'Kooperatif çayı: “Sabah çayı haber gibi sıcak.”'},
  {h:'Başkent Gençlik Sineması bu hafta: “Son Penaltı”.'},
  {h:'Maç günü tren seferleri yarım saat erken kalkacak.'},
  {h:'Aranıyor: iyi bir sol kanat. Müracaat: Kulüp lokali, saat 17:00.'},
  {h:'Satılık: iki bilet, kuzey tribünü, mümkünse sessiz.'},
  {h:'Berber Orlan’da maç öncesi tıraş: 3 Draz, tribüne yerleşme kolaylığı hediye.'},
  {h:'Bahçe sulama borusu satılık. Sorun yok, stadın suyu bitmiyor.'},
  {h:'Radyo tamiri: eski telsizler, yenilerinden daha çok konuşur.'},
  {h:'Kalaycı Emil: “Her tencereyi bir daha dinletirim.”'},
  {h:'Aile dostu pansiyon: tribüne beş dakika, soruşturmaya on.'},
  {h:'Çiçekçi Mira: Hakeme çiçek göndermek yasak, ama maça serbest.'},
  {h:'Tamirci Brolin: Bisiklet, daktilo, saat. Maç saati hariç.'}],
 kucuk:['“Okuyan başkan, çay içmeyi unutmasın.”','Bu sayıda hata yoktur; hata varsa bir sonraki sayıda düzeltmeyi unutmayacağız.','Gazete, Drazovya Basın Birliği’nin onaylı kâğıdıyla basılmıştır.','Baskı hatası: bir önceki sayıdaki hata.','Okurlarımızdan istek: haberlere cevap yazmayın, haberler cevap vermez.','Önemli duyuru: bu gazete yakılmak için değil, okunmak içindir.','Sayfa altı şiiri: “Kapı çalındı, çay soğudu.”','Düzeltme: dünkü “hakem” kelimesi “kalem” olarak okunmalıdır.']
};

/* ====== KÖŞE: easter egg ve karışık içerik ====== */
CNT.KOSE=[
 {kind:'burc',title:'BURÇLAR',b:'Koç: Telefon çalacak, açmak sizin kararınız. · Aslan: Kapınızda bir gölge olabilir; şapkasına bakın. · Terazi: Kasadaki rakamlar sizi şaşırtabilir; hesap iki kez yapılmalı.'},
 {kind:'burc',title:'BURÇLAR',b:'Boğa: Bu hafta tribün sizden yana, ama sabırsız. · Yengeç: Eski bir dost bir iyilik isteyecek, “eski” kelimesine dikkat. · Akrep: Bakanlığa karşı nazik kalın.'},
 {kind:'burc',title:'BURÇLAR',b:'İkizler: İki sürpriz, ikisi de aynı kapıdan. · Başak: Kaleciye güvenin, ama kaleci kimseye güvenmesin. · Yay: Cuma akşamı yağmur; şemsiyeniz yoksa kahve içilir.'},
 {kind:'burc',title:'BURÇLAR',b:'Oğlak: Maliye müdürünüz sizi arayacak, cevaplamayın demiyoruz ama düşünün. · Kova: Sizi izleyen biri var; belki tribün, belki başkası. · Balık: Uyku bu hafta kısa, düşünceler uzun.'},
 {kind:'bulmaca',title:'BULMACA',b:'Soldan sağa 1: “Kalesini koruyan” (6 harf, eldiven giyer). Yukarıdan aşağıya 3: “Tribünün kalbi” (7 harf). Dünkü çözümler: HAKEM, GOL.'},
 {kind:'bulmaca',title:'BULMACA',b:'Soldan sağa 2: “Başkanın masasında duran şey” (5 harf, çalar). Yukarıdan aşağıya 1: “Maçın sonu” (4 harf). Dünün çözümü: KALECİ.'},
 {kind:'bulmaca',title:'BULMACA',b:'Soldan sağa 4: “Savunmanın en önü” (6 harf). Yukarıdan aşağıya 2: “Gazetede en sevilen sayfa” (5 harf, yarı şaka). Dünün çözümü: TELEFON.'},
 {kind:'irena',title:'IRENA MALEK – NOTLAR DEFTERİNDEN',b:'Bu hafta bir kapı çalacak. Çalan şapka giyiyorsa lütfen yönetim kurulu ile konuşmadan karar vermeyin. Bu bir tavsiye, tehdit değil. Tehditler genellikle daha kibar yazılır.'},
 {kind:'irena',title:'IRENA MALEK – NOTLAR DEFTERİNDEN',b:'Bir otobüs hikâyesi yaklaşıyor. Tribünler sabırsız, kasalar boş. Kazanan olmayacak, ama hikâye iyi bir hikâye olacak.'},
 {kind:'irena',title:'IRENA MALEK – NOTLAR DEFTERİNDEN',b:'Bakanlık locaları herkes için aynı değildir: bazılarına oturmak için davet gelir, bazılarına “neden gelmediniz” diye mektup.'},
 {kind:'irena',title:'IRENA MALEK – NOTLAR DEFTERİNDEN',b:'Dostlarımız artık sadece liman işçisi değil, bazen maaşı kulüpten çıkıyor. Kimin maaşı, bir gün öğreneceksiniz.'},
 {kind:'mektup',title:'OKUR MEKTUPLARI',b:'“Sayın editör, Sorevna’da pazar günleri tren kalkmıyor. Maça nasıl gidelim? Bir tren sevdalısı.” — Yanıt: Yürüyerek; yol boyunca çay var.'},
 {kind:'mektup',title:'OKUR MEKTUPLARI',b:'“Maç sonrası kulüp lokalinde hakemler hakkında fazla konuşuluyor. Bunu kim denetliyor?” — Yanıt: Garsonlar, ama onlar da dinleyici.'},
 {kind:'mektup',title:'OKUR MEKTUPLARI',b:'“Bilet fiyatı sabit kaldı, ama simit küçüldü.” — Yanıt: Simit, bilete oranla daha hızlı enflasyonlandı.'},
 {kind:'soz',title:'BUGÜNÜN SÖZÜ',b:'“Gol atmak kolay, gol saymak zor.” — Eski kaptan Tomas Ilkin'},
 {kind:'soz',title:'BUGÜNÜN SÖZÜ',b:'“Bir kulüp üç şeyle yaşar: taraftar, para, ve söz. İkisi bitince sözle idare edilir.” — Muhasebeci Sonja Pravec'},
 {kind:'soz',title:'BUGÜNÜN SÖZÜ',b:'“Kapıdan giren her şapka bir soru getirir. Cevap vermek zorunda değilsin, ama soru gitmez.” — Kulüp bekçisi'},
 {kind:'radyo',title:'RADYO ÇİZELGESİ',b:'17:00 “Spor Masası” · 18:30 “Halk ve Tribün” · 21:00 “Akşam Haberleri” · 23:00 “Gece Yarısı Maç Özetleri”. Yayın akışında değişiklik olabilir; radyo bilir, biz yazarız.'},
 {kind:'radyo',title:'RADYO ÇİZELGESİ',b:'16:00 “Gençlik Saati” · 19:00 “Derbi Günlüğü” · 22:00 “Sınırdan Sesler” · 00:00 “Sessizlik” (yayın tamamen susturulacak, kulaklık takmayın).'},
 {kind:'sozluk',title:'KÜÇÜK SÖZLÜK',b:'“Şeffaflık: kamerada bir şey görünmesi; “kamera”: şeffaflığı kapatan mekanizma.” — Spor Kulübü Sözlüğü, 3. baskı.'},
 {kind:'sozluk',title:'KÜÇÜK SÖZLÜK',b:'“Dostluk maçı: maç başlamadan sonuca karar verilmiş oyun.” — Spor Kulübü Sözlüğü, 3. baskı.'}
];

/* ====== SERİ ESTER EGG: Kayıp çanta (ilan sütununda sırayla çıkar) ====== */
CNT.SERIAL={id:'canta',items:[
 {after:2,h:'Kayıp: kahverengi deri evrak çantası. Bulana ödül verilecektir.'},
 {after:7,h:'Evrak çantasını bulan kimse ödülü almadı. İlan sahibi bir daha görünmedi.'},
 {after:13,h:'Limandaki bir hurdacı, içinde sadece bir şapka olan deri çanta buldu. Şapka eski moda.'},
 {after:20,h:'Şapka ve çanta, kulüp önünde bırakıldı. Not: “Sahibi bilir.” İmza yok.'},
 {after:31,h:'Çanta sahibi bulundu; çantayı “yanlışlıkla” bıraktığını söyledi. Evrak içinde yedi sayfalık bir fikstür var.'}]};

/* ====== PİYASA ŞABLONLARI ====== */
CNT.MKT={
 up:[
  ['Borsa sakin yükseldi: VBİ %{pct} artışla {vbi} puan','Yatırımcılar {r}.'],
  ['Borsada hafif iyimserlik: VBİ {vbi}','Gün boyunca düşük hacim, yüksek bekleyiş: {r}.']],
 up1:[
  ['Borsa güne iyi başladı: VBİ %{pct} yükselişle {vbi}','Sanayi hisseleri öne çıktı; {r}.'],
  ['VBİ yükseliş trendine girdi: {vbi} puan','Uzmanlar {r} dedi, bazıları “bunu geçen hafta da dediler” diye ekledi.']],
 up2:[
  ['Borsada sert yükseliş! VBİ %{pct} sıçradı: {vbi}','Salon alkışladı. {r}.'],
  ['VBİ rekora koşuyor: {vbi} puan','Kapanışta herkes gülümsüyordu, ama gazeteciler ters köşe bekliyor: {r}.']],
 dn:[
  ['Borsa hafif geriledi: VBİ %{pct} düşüşle {vbi}','Yatırımcılar {r}.'],
  ['VBİ’de yatay seyir: {vbi}','{r}.']],
 dn1:[
  ['Borsada satış baskısı: VBİ %{pct} değer kaybetti','Gün sonunda {vbi} puana indi; {r}.'],
  ['VBİ düşüşe geçti: {vbi}','Uzmanlar {r} diyor, esnaf “ne olacak bizim hâlimiz?” diye soruyor.']],
 dn2:[
  ['Borsada kara gün: VBİ %{pct} çöktü','Endeks {vbi} puana geriledi. {r}.'],
  ['Borsa sert düştü: Piyasalarda alarm','VBİ {vbi}; kapanış zili çalarken kimse alkışlamadı: {r}.']],
 reasons:{
  low:['sanayi siparişlerinin artmasından memnun','ihracat beklentilerinden umutlu','kış öncesi enerji planına güveniyor','tarım hasadının iyi geçmesine sevindi'],
  mid:['yeni kota düzenlemesine bakıyor','federasyon ve spor yatırımlarını izliyor','maden fiyatlarına odaklanıyor','sınırdan gelecek haberleri bekliyor'],
  high:['sınır gerginliğinden endişeli','Velkarya ile ticaret kotalarından temkinli','gece yarısı sirenlerinin ardından panikte','“belirsizlik” sözcüğünü bu hafta kırk kez duydu']}
};
CNT.SHOCK={stat_bagis:{vbi:.8,kur:0,reason:'inşaat hisselerine yöneldi'},sike_kabul:{vbi:-1.4,kur:.3,reason:'spor yatırımlarına güveni sorguluyor'},sapkali_dinle:{vbi:-.5,kur:.6,reason:'kulüp çevresindeki yabancı sermaye söylentisini konuşuyor'},fabrika_anlas:{vbi:.7,kur:0,reason:'sanayi–spor işbirliğini olumlu buldu'},loca_red:{vbi:-.3,kur:.2,reason:'bakanlık ilişkilerini izliyor'}};

/* ====== MAÇ HABERİ ====== */
CNT.MATCH={
 win:['{a} {gf}-{ga} ile {b}’i devirdi','{a}, {b} karşısında üç puanı kaptı: {gf}-{ga}','{b} direnemedi: {a} {gf}-{ga} kazandı','{a} sahada dev gibi: {b} {gf}-{ga} yıkıldı'],
 lose:['{a}, {b} karşısında {gf}-{ga} yenildi','{b} sahadan galip ayrıldı: {a} {gf}-{ga} kaybetti','{a} puan veremedi: {b} {gf}-{ga} kazandı','Tribün suskun: {a} {gf}-{ga} geriye düştü'],
 draw:['{a} ile {b} {gf}-{ga} berabere','{a}, {b} karşısında bir puana razı oldu: {gf}-{ga}','Gol düellosu olmadı: {a}–{b} {gf}-{ga}'],
 bw:['Taraftar grupları maç sonrası uzun süre tribünde kaldı.','Soyunma odasında bayram havası vardı; hoca “daha yolun başındayız” dedi.','Yönetim kurulu galibiyetin kasaya ve morale yansımasını bekliyor.','Maçın adamı orta sahadan çıktı; tribün adını haykırdı.','Şehirde atkılar sabaha kadar sokaklarda dolaştı.'],
 bl:['Tribünde bazı gruplar yönetimi protesto etti.','Kulüp lokalinde akşam geç saatlere kadar süren bir toplantı yapıldığı öğrenildi.','Hoca “hata bizim” dedi, ama kimse kimin hatası olduğunu söylemedi.','Yönetim kurulu üyeleri “sabır” çağrısı yaptı; sabrın faizi ise hesapta yok.','Futbolcular sahada beş dakika kaldı; soyunma odası kapısı kapalıydı.'],
 bd:['İki takım da ikinci yarıda tempoyu düşürdü; tribün sonuçtan memnun ayrılmadı.','Hakemin son düdüğüne kadar umut vardı, sonra sessizlik.','Kaleciler günün kahramanı oldu; golcüler ise ertesi gün için cesaret topladı.'],
 streakW:'Üçüncü galibiyetini üst üste alan {a} yükselişte.',streakL:'Üç maçtır kazanamayan {a}’da hoca koltuğu konuşuluyor.',derby:'Derbinin gerginliği maçtan sonra da sürdü.',leader:'Bu sonuçla {a} liderliği devraldı.'
};

/* ====== TELEFON GÖRÜŞMELERİ ====== */
CNT.CALLS={
 grp:{Siyaset:'resmi',Federasyon:'resmi',Kulüp:'dostane',Basın:'dostane',Yeraltı:'yeralti',Başkanlar:'dostane'},
 open:{ /* başkan tipine göre: [sıcak, mesafeli, soğuk] */
  'Parti sadığı':['Selam yoldaş başkan. Kayıtlar burada, ama dostluk da kayıt altında.','Başkan, resmî bir hatla konuşuyoruz. Kısa tutalım.','Evet. Kim arıyor? Hatlar dinleniyor.'],
  'Eski sendikacı':['Yoldaş! Tribünde görüşürüz diyordum, telefondan da iyi.','İşçi hakkı yerinde duruyor, sen söyle.','Ne var? Zam konusu değilse kapatırım.'],
  'Tüccar':['Ah başkan, tam seni düşünüyordum. Ticaret biraz da dostluktur.','Konuşalım, ama zamanım parayla ölçülür.','Faturası olan bir iş mi? Yoksa hatır mı?'],
  'Yeraltı adamı':['Başkan! Eski dost gibi aradın, seviyorum.','Konuş. Ama sesi alçak tut.','Beni arayacak kadar cesursun demek.'],
  'Muhalif':['Selam. Hâlâ nefes alıyoruz demek ki. Buyur.','Telefonlar dinleniyor biliyorsun. Kısa konuş.','Hangi taraftansın şimdi?'],
  'Akademisyen':['Merhaba, tam raporu bitirmiştim. Nasıl yardımcı olabilirim?','Dinliyorum, ama kısaca ve rakamlarla.','Konu nedir? Belge var mı?'],
  'Köy bilgesi':['Hoş geldin başkan. Çay soğumadan konuşalım.','Dinliyorum. Acele etme, söz bir kez söylenir.','Anlat bakalım ne dertle aradın.']},
 openFixed:{
  bakan_yrd:['Başkan! Seni arayacaktım. Bakan çok memnun.','Evet başkan, buyurun. Çok vaktim yok.','Ah, siz… Santral bağladı sanırım.'],
  bakan:['Başkan. Futbol bizim ortak sevincimiz, değil mi?','Dinliyorum. Konu önemliyse sekreterle de görüşün.','Neden arıyorsunuz?'],
  parti:['Yoldaş başkan! Parti bu kulübe güveniyor.','Kayıtlara geçiyor. Söyleyin.','Hatta başka kimse yok mu?'],
  fed:['Başkan, federasyon kapısı sana açık. Sorun nedir?','Konuşalım. Ama resmî kanaldan.','Federasyon meşgul. Mesaj bırakın.'],
  hakemk:['Komite sizi dinliyor. Şikâyet mi, dilek mi?','Dinliyoruz. Yazılı olsa daha iyi olurdu.','Hakem komitesi telefonlara pek bakmaz.'],
  hoca:['Başkan, iyi ki aradınız. Çocuklar çok güzel çalışıyor.','Hocayım, buyurun. İdman yarım kaldı ama dinlerim.','Başkan, bu saatte arayacak ne var?'],
  mali:['Başkan, muhasebe hazır. Rakamlar çok iyi görünmüyor ama dürüst.','Evet, mali müdür dinliyor.','Bu ay kasada yaratıcılık gerekecek, bilginiz olsun.'],
  gazeteci:['Başkan! Aradığınıza memnunum. Notlarım hazır.','Dinliyorum. Röportaj için mi, yoksa pazarlık için mi?','Çok geç aradınız; yazı gitti.'],
  radyo:['Merhaba başkan! Mikrofonlar hazır.','Ses kontrolü yaparken seni duydum. Söyle.','Yayın saatinde arama, lütfen.'],
  mafya:['Başkan! Eski dostu hatırladın.','Dinliyorum. Çabuk söyle.','Beni arayacak cesareti buldun, ha?'],
  kurye:['Zarf mı lazım başkan? Güvercin hazır.','Ne taşıyacağız, kime, ne zaman?','Telefonda konuşmam. Ama dinliyorum.'],
  eskihakem:['Sesin hâlâ aynı! Kaç yıl oldu.','Evet. Kim arıyor?','Bu hatta ben hakem değilim artık.']},
 sc:{
  bakan_yrd:[
   {text:'Cumartesi maçı için locayı hazırlamanızı istiyor.',ch:[{t:'Hazırlarız.',fx:{hukumet:3},rd:5,tag:'loca_hazir',re:'Mükemmel. Kayıtlarda iyi görünüyor.'},{t:'Bu hafta olmaz.',fx:{hukumet:-3},rd:-5,tag:'loca_geri',re:'Not aldım.'}]},
   {text:'Stat projesi için “gönüllü katkı” bekliyor.',ch:[{t:'Katkı yaparım (−30.000).',fx:{hukumet:3,para:-30000},rd:5,tag:'stat_kucuk',re:'Çok değerli bir davranış.'},{t:'Elimiz dar.',fx:{hukumet:-1},rd:-2,re:'Anlıyoruz.'}]}],
  bakan:[
   {text:'Federasyon seçimi öncesi desteğinizi soruyor.',ch:[{t:'Elbette destek.',fx:{hukumet:3,yonetim:-1},rd:6,tag:'fed_destek',re:'Sizi unutmayacağız.'},{t:'Kararımı sonra veririm.',fx:{hukumet:-1},rd:-2,re:'Beklerim.'}]}],
  parti:[
   {text:'Kulüp lokalinde bir parti toplantısı yapmak istiyor.',ch:[{t:'Lokali açarım.',fx:{hukumet:3,taraftar:-1},rd:6,tag:'parti_lokal',re:'Yoldaşça bir davranış.'},{t:'Kulüp tarafsızdır.',fx:{hukumet:-3,taraftar:2},rd:-6,tag:'parti_ret',re:'Bunu da kayda alırız.'}]}],
  fed:[
   {text:'Kulüplerden mali rapor bekliyor.',ch:[{t:'Raporu göndereyim.',fx:{hukumet:1,yonetim:1},rd:4,re:'Zamanında olursa memnun oluruz.'},{t:'Bu hafta olmaz.',fx:{yonetim:-1},rd:-3,re:'Bir hafta daha verelim.'}]}],
  hakemk:[
   {text:'Hakem atamaları hakkında şikâyetleri dinliyor.',ch:[{t:'Şikâyetim var.',fx:{hukumet:-1},rd:-2,tag:'hakem_sikayet',re:'Yazılı olarak iletin.'},{t:'Şikâyet yok.',fx:{},rd:3,re:'Güzel. Komite memnun.'}]}],
  hoca:[
   {text:'Orta saha için yeni bir isim istiyor.',ch:[{t:'Araştırırım.',fx:{yonetim:1},rd:4,tag:'hoca_orta_saha',re:'Güzel, bekliyorum.'},{t:'Elimizdekilerle devam.',fx:{},rd:-3,re:'Peki başkan.'}]},
   {text:'Sakatlık raporlarını konuşmak istiyor.',ch:[{t:'Kadroyu rotasyonla idare et.',fx:{yonetim:1},rd:3,re:'Anladım.'},{t:'Oynasınlar.',fx:{taraftar:1,yonetim:-1},rd:-3,tag:'hoca_riskli',re:'Risk sizde, başkan.'}]}],
  mali:[
   {text:'Ay sonu ödemeler için kasa durumunu soruyor.',ch:[{t:'Ek gelir bul.',fx:{yonetim:1},rd:3,re:'Çalışırım.'},{t:'Bir ödemeyi ertele.',fx:{yonetim:-1,para:20000},rd:-2,re:'Anlaşıldı.'}]}],
  gazeteci:[
   {text:'Bilet gelirleri hakkında açıklama bekliyor.',ch:[{t:'Açıklarım.',fx:{yonetim:2},rd:6,tag:'irena_acikla',re:'Yarınki sayıda.'},{t:'Yorum yok.',fx:{taraftar:-1},rd:-4,tag:'irena_susma',re:'Peki.'}]}],
  radyo:[
   {text:'Canlı yayına çıkmanızı istiyor.',ch:[{t:'Çıkarım.',fx:{taraftar:2},rd:5,re:'Pazartesi 18:30.'},{t:'Vaktim yok.',fx:{},rd:-2,re:'Peki, sonra.'}]}],
  mafya:[
   {text:'“Küçük bir iyilik” istiyor.',ch:[{t:'Dinliyorum.',fx:{mafya:5,hukumet:-3},rd:6,tag:'mafya_iyilik',re:'Güzel. Konuşuruz.'},{t:'Meşgulüm.',fx:{mafya:-3},rd:-5,re:'Meşgul olanlar hatırlanır.'}]},
   {text:'Eski bir borcu hatırlatıyor.',ch:[{t:'Ödeyeceğim.',fx:{mafya:3,para:-40000},rd:5,tag:'mafya_odeme',re:'Akıllıca.'},{t:'Hatırlamıyorum.',fx:{mafya:-6},rd:-8,tag:'mafya_inkar',re:'Biz hatırlıyoruz.'}]}],
  kurye:[
   {text:'Zarf taşımak için hazır, fiyatını söyleyecek.',ch:[{t:'Anlaşalım (−20.000).',fx:{mafya:2,para:-20000},rd:5,tag:'kurye_anlas',re:'Zarf yolda.'},{t:'Gerek yok.',fx:{},rd:-1,re:'Hazırız, ihtiyacın olursa.'}]}],
  eskihakem:[
   {text:'Eski dostlarının hâlâ yardımcı olabileceğini söylüyor.',ch:[{t:'Dinleyeyim.',fx:{hukumet:-2,mafya:1},rd:5,tag:'hakem_zarf',re:'Hep böyle konuşulur.'},{t:'İlgilenmiyorum.',fx:{hukumet:1},rd:-3,re:'Sen bilirsin.'}]}]},
 pres:[
  {text:'Dostluk maçı önermek istiyor.',ch:[{t:'Kabul (−20.000).',fx:{taraftar:2,para:-20000},rd:6,tag:'dostluk',re:'Güzel, tarihi sen ayarla.'},{t:'Reddet.',fx:{},rd:-4,re:'Peki. Sahada görüşürüz.'}]},
  {text:'Genç bir oyuncu için ödünç görüşmesi yapmak istiyor.',ch:[{t:'Görüşelim.',fx:{yonetim:1},rd:5,tag:'odunc',re:'Detayları konuşuruz.'},{t:'Kadroma lazım.',fx:{},rd:-3,re:'Anlıyorum.'}]},
  {text:'Derbi öncesi tribün güvenliği için ortak açıklama istiyor.',ch:[{t:'Ortak açıklama yapalım.',fx:{hukumet:1,taraftar:-1},rd:5,tag:'ortak_aciklama',re:'Federasyon memnun olur.'},{t:'Herkes kendi işine baksın.',fx:{taraftar:1},rd:-3,re:'Sen bilirsin.'}]},
  {text:'Federasyon toplantısında ortak oy kullanmayı öneriyor.',ch:[{t:'Destek veririm.',fx:{hukumet:-1},rd:8,tag:'fed_oy',re:'Bunu unutmayacağım.'},{t:'Bağımsız kalırım.',fx:{},rd:-5,re:'Hayal kırıklığı.'}]},
  {text:'Hakem atamalarından şikâyetçi, destek arıyor.',ch:[{t:'Birlikte yazalım.',fx:{hukumet:-2,yonetim:1},rd:6,tag:'hakem_ortak',re:'Mektubu yarın gönderelim.'},{t:'Karışmam.',fx:{},rd:-3,re:'Peki.'}]},
  {text:'Kısa bir kahve görüşmesi için lokale davet ediyor.',ch:[{t:'Gelirim.',fx:{yonetim:1},rd:5,tag:'kahve_evet',re:'Çaylar benden.'},{t:'Başka zaman.',fx:{},rd:-2,re:'Elbette.'}]}],
 chat:{
  resmi:['Her şey nizamında, başkan.','Bu aralar iş çok; ama klasik şikâyet.','Rapor her zamanki gibi. Bir aksilik yok.'],
  dostane:['Fena değil, fena değil. Siz?','Aman ne olsun, maç haftası biliyorsun.','Çay içiyorum, haberlere bakıyorum.'],
  yeralti:['Hava güzel, iş sakin. Sessizlik iyidir.','Limanda yine hareket var.','Yok bir şey. Yani olsa da söylemem.']},
 rumor:{
  resmi:['Bakanlıkta yeni bir kulüp denetimi konuşuluyor.','Federasyonda hakem atama sistemi tartışılıyor; sonuç çıkmadan değişir.','Sınır birliklerinin tatbikatı uzayabilir, duydum.','Kupa formatı için gizli bir toplantı yapılacakmış.'],
  dostane:['Rakip kulüplerden birinin kasası boşmuş, maaşlar geç.','Bir kulüp başkanı bu hafta istifa edebilirmiş.','Irena Malek yeni bir dosya hazırlıyormuş, kimin hakkında bilmiyorum.','Taraftar grupları arasında bir uzlaşı konuşuluyor.'],
  yeralti:['Limanda gece sevkiyatı varmış. Yakında kulüp çevresi de hareketlenir.','Bir hakemin telefonu çok çalıyor son zamanlarda.','Şapkalı yabancılardan söz edildi. Kapına gelirlerse dikkatli ol.','Birileri sınırın öbür tarafıyla iş yapmayı düşünüyor.']}
};

/* ====== OTOMATİK HABER ÜRETİCİ: yazılı havuz bitince şablonlardan binlerce benzersiz haber üretir ====== */
CNT.NAMES={fn:['Viktor','Aleksan','Boris','Dimitar','Emil','Fedor','Gregor','Hristo','Ivan','Jaromir','Kazimir','Lazar','Milan','Nikola','Oskar','Petar','Radomir','Stefan','Tomas','Ulrik','Vladan','Zoran','Anton','Bogdan','Damir','Evgen','Goran','Ilya','Jozef','Karel','Leon','Marek','Nenad','Pavel','Rastko','Sava','Teodor','Vasil','Irena','Mira','Sonja','Dana','Olga','Vesna','Jelena'],
 sn:['Orlen','Varkov','Dravin','Hrastek','Kolman','Brenk','Sorvan','Telek','Mirkov','Padrin','Zelen','Korval','Hadek','Brolin','Vesko','Rudnik','Stanek','Lorvat','Gavrin','Dimek','Pelnar','Tovar','Ilkin','Marsek','Bukar','Cerven','Drozd','Fenik','Gorin','Holub','Jelen','Kadar','Lobov','Mazur','Nemec','Oravec','Rybak','Sedlak','Turek','Zajic']};
CNT.GENSLOTS={
 fab:['Narven Dokuma','Kaldren Çelik','Soreth Un','Varnesk Tersane','Orzavik Makine','Belzora Cam','Ruzdava Ayakkabı','Tavorsk Tuğla','Velegrad Kâğıt','Korzava Boya','Estovar Vida','Morzalen Süt','Sorevna Ağaç İşleri','Mirovane Şişe','Drovess Deri','Zdravik Balık','Velkar Elektrik','Zarevna Halı'],
 urun:['traktör','forma','tren vagonu','tezgâh','kumaş','buğday','kömür','bakır','gemi','radyo','daktilo','bisiklet','çimento','ayakkabı','konserve','sabun','kablo','tuğla','çay','ekmek unu'],
 sektor:['inşaat','liman','tarım','maden','dokuma','makine','enerji','spor malzemesi','balıkçılık','ulaştırma'],
 kurum:['Ticaret Bakanlığı','Maliye Bakanlığı','Planlama Kurumu','Dış Ticaret Kurumu','Hâl Komitesi','Çalışma Bakanlığı','Kooperatifler Birliği','İstatistik Dairesi','Sanayi Bakanlığı','Gümrük Müdürlüğü'],
 ulke:['Velkarya','Sarmovia','Dacrenya','Ardevra','Valestran','Belcenne','Vandreliya'],
 gun:['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'],
 mevki:['kaleci','stoper','sol açık','golcü','orta saha oyuncusu','kanat oyuncusu','libero','sağ bek'],
 yer:['liman','tren garı','kooperatif lokali','sinema','pazar yeri','fabrika kantini','stat girişi','radyo binası','berber dükkânı','çay ocağı'],
 esnaf:['Berber','Tamirci','Kalaycı','Çiçekçi','Terzi','Saatçi','Fırıncı','Kunduracı','Marangoz','Bakkal'],
 slogan:['Her tencereyi bir daha dinletirim.','Maç öncesi tıraş, maç sonrası teselli.','Bilet küçük, umut büyük.','Saatiniz bozulursa maç saati değil.','Çiçek hakeme yasak, maça serbest.','Ekmek sıcak, haber soğuk.','Terzi dikiş atar, hakem düdük.','Sizin tamir ettiğiniz bizim bildiğimiz.','Eskiyi yeni gibi yaparız; yenisini zaten bulamazsınız.','Tribünde ayakta, evde rahat.','Sabah gazetesi, akşam sohbeti.','Güvenilir adres: kapıdan üç numara.'],
 sebep:['sis','bakım çalışması','grev söylentisi','yeni kural','evrak eksikliği','yakıt tasarrufu','hava muhalefeti','denetim'],
 sayiSoz:['bir','iki','üç','dört','beş','altı','yedi','sekiz'],
 olay:['tatbikat','tören','denetim','toplantı','yürüyüş','konser','sergi','kampanya']
};
CNT.GEN={
 gundem:[
  ['{kurum} yeni {sayi} maddelik düzenleme hazırladı','Düzenleme spor kulüplerini de kapsıyor. Madde sayısı yüksek, okuyan sayısı düşük.'],
  ['Federasyon {gun} günkü toplantıda {sayi} kararı kabul etti','Kararlar gizli tutuluyor; ama masaya konan çaylar sayılabilir.'],
  ['{city} stadında yenileme: {sayi} bin kişilik yeni tribün','Proje, “spor halkındır” sloganıyla tanıtıldı. İşçiler şantiyede çay molası bile vermedi.'],
  ['Parti il toplantısında “{sayi} yıllık plan” vurgusu','Delegeler konuşmanın sonunda alkışladı; ilk alkışı kimin başlattığı sorulmadı.'],
  ['Spor Bakanı {city} bölgesindeki kulüpleri ziyaret etti','Ziyaret sırasında bakan kulüp başkanlarıyla çay içti, çayı kimin ısmarladığı bilinmiyor.'],
  ['{kisi} Federasyon Disiplin Kurulu’na atandı','Atama haberi spor camiasında sürpriz yarattı; kimse itiraz etmedi, bu da asıl sürprizdi.'],
  ['Maç günü güvenlik tedbirleri artırıldı: {sayi} yeni görevli','Tribün girişlerinde pankart kontrolü sıkılaştırıldı. Taraftarlar “kontrol edilecek bir şey kalmadı” diyor.'],
  ['{kurum}, kulüplere {sayi} günlük süre verdi','Bilançolar sunulmazsa idari yaptırım uygulanacak. Hangi yaptırım olduğu açıklanmadı; “idari” yeterli görüldü.'],
  ['{city} bölgesinde taraftar bayrağı yasağı tartışılıyor','Yerel yönetim “güvenlik için” dedi, taraftar “kimliğimiz için” cevabını verdi.'],
  ['{gun} günü büyük {olay}: stat çevresinde trafik kapanacak','Belediye alternatif güzergâhları duyurdu. Alternatif güzergâhların da alternatifi gerekecek.'],
  ['Hakem komitesinden {sayi} yeni atama','Atama listesi gece yarısı asıldı; sabah saat altıda yarısı silindi.'],
  ['Kulüp başkanlarına “{sayi} maddelik etik bildirgesi” imzalatıldı','İmza töreni kısa sürdü; kalemler masada kaldı, bildirgeler çekmecelere gitti.']],
 eko:[
  ['{fab} fabrikasında {urun} üretimi yüzde {pct} arttı','{kurum} verilerine göre {city} bölgesinde {sektor} üretimi bu ay hedefi aştı. Müdür “emek zaferi” dedi; işçiler vardiya saatini sordu.'],
  ['{city} pazarında {urun} fiyatı yüzde {pct} değişti','{kurum}, dalgalanmanın geçici olduğunu bildirdi. Pazarcılar “geçici olanlar uzun sürer” diyor.'],
  ['{kurum}: {sektor} ihracatı {ulke} yönünde yüzde {pct} arttı','Yetkililer ticaret kotasının iyi işlediğini söylerken uzmanlar sınır gerginliğini hatırlattı.'],
  ['{city} kooperatifinde {urun} stoku tükendi','Dağıtım komitesi yeni sevkiyatın {gun} günü geleceğini duyurdu. Kuyruk yine de bugünden oluştu.'],
  ['{fab} işçileri vardiya düzeninden memnun: {sayi} yeni işçi alındı','Sendika temsilcisi “iş güvencesi artık yazılı” dedi; yazı henüz kimsenin elinde yok.'],
  ['{city} bölgesinde {sayi} yeni {urun} atölyesi açıldı','Atölyeler gençlik birliğinin “üretimde gençlik” kampanyasına bağlı. Açılışta çay ücretsizdi.'],
  ['Kamu bankasından {sektor} sektörüne yüzde {pct} kredi artışı','Banka müdürü, kredilerin kulüp ve spor kuruluşlarına da açılabileceğini ima etti.'],
  ['{kurum} {city} depolarında denetim yaptı','{urun} stokunun kayıtla uyuşmadığı belirlendi. Sorumlular “sayım hatası” dedi, kayıtlar “hata” dedi.'],
  ['{ulke} ile {urun} takas anlaşması imzalandı','Takas oranı gizli tutuldu. Basın toplantısında yalnızca çay ikram edildi.'],
  ['{city} bölgesinde elektrik kesintisi {gun} günü {sayi} saat sürecek','Kurum, {sebep} nedeniyle çalışma yapıldığını söyledi; fabrikalar vardiya saatlerini kaydırdı.'],
  ['Emekli maaşlarında yüzde {pct} artış talebi','Emekliler Birliği dilekçesini {kurum} tarafına iletti. Cevap “inceleniyor”.'],
  ['{sayi} bin ton {urun} stratejik depoya alındı','Kıtlık söylentilerinin önüne geçmek amaçlanıyor. Söylenti ise depodan hızlı yayılıyor.'],
  ['Dış ticarette {ulke} için ek gümrük kuralı','Kamyon sırası {sayi} kilometreye ulaştı. Şoförler “çay içiyoruz” diyor.'],
  ['{city} halkı bu hafta {urun} kuyruğunda','Sevkiyat gecikmesi nedeniyle bazı mağazalarda satış sınırlandı. Satış görevlileri “kota” kelimesini sık kullandı.']],
 sinir:[
  ['{ulke} sınırında {sayi} kişilik grup gözaltına alındı','Grup “turist” olduğunu söyledi; ancak çantalarında harita ve termos vardı.'],
  ['Sınır şeridinde {gun} gecesi {sayi} dakika siren çaldı','Yetkililer “rutin deneme” dedi. Köylüler rutinin bu kadar uzun sürmesini garipsedi.'],
  ['{ulke} basını Drazovya liglerini “devlet tiyatrosu” diye yazdı','Spor Bakanlığı cevap vermedi; ama cevap hazırlanmış.'],
  ['{ulke} ile ticarette “belirsiz” hafta: {urun} sevkiyatı durdu','Gümrük memurları yeni kuralı “yorumluyor”. Kamyon şoförleri ise bekliyor.'],
  ['Sınır köylerinde {sayi} yeni gözetleme kulesi','Askerî sözcü kulelerin “güvenlik için” olduğunu belirtti. Kuleler köyleri de izliyor.'],
  ['{ulke} elçisi Dışişleri’ne çağrıldı','Görüşmenin ardından açıklama yapılmadı. Elçi çıkışta yalnızca “hava soğuk” dedi.'],
  ['Radyoda {ulke} yayını: karıştırıcı {sayi} saat devrede','Dinleyiciler gece yarısı bir şarkının bölündüğünü, ardından garip bir sessizlik olduğunu bildirdi.'],
  ['Sınır karakolunda {urun} kaçakçılığı yakalandı','Şüpheliler “sadece bir kamyon” dedi; kamyonda çift katlı gizli bölme bulundu.'],
  ['{ulke} ile spor müsabakası için gizli görüşme','Federasyon “dostluk için” diyor, ancak masadaki dosya kalın.'],
  ['Dış basın: “Drazovya’da futbol sınırı aşan bir mesele”','{ulke} gazeteleri kulüp başkanlarının politik bağlantılarını inceledi. Spor Bakanlığı “her kulüp halkındır” dedi.'],
  ['{ulke} yönünden gelen {sebep} sınırda {sayi} saat bekletti','Gümrükçüler {sebep} sırasında bile evrak istedi.'],
  ['Gece yarısı sınırda ışık gösterisi: {ulke} tarafı fener yaktı','Drazovya karakolu cevap vermedi. Karakol komutanı “selam almak da bir görevdir” dedi.'],
  ['{sayi} casus şüphelisi ortak istasyonda sorguya çekildi','Biri gazeteci kimliği taşıyordu. Rehber kitapları yoktu.'],
  ['Tahıl sevkiyatı {ulke} sınırında {sayi} saat bekletildi','Evrakta imza eksikti. Eksik imza sahibinin kim olduğu hâlâ gizli.']],
 mag:[
  ['Ünlü {mevki} {yer} önünde görüldü: “Biraz hava alıyorum”','Çevredekiler imza istedi; {mevki} “imzam yönetimde” diyerek gülümsedi.'],
  ['{kisi} anılarını anlattı: “{sayi} yıl önce tribün susmazdı”','Röportajın sonunda eski oyuncu kupalarını sildiğini, ama anılarını silemediğini söyledi.'],
  ['{city} bölgesinde yeni sinema açıldı, ilk gösterim futbol belgeseli','Salon dolu. Perde açılırken müzik çalarken ayağa kalkıldı; sonra herkes oturdu çünkü film başladı.'],
  ['Radyoda spor programının sunucusu değişti: yeni ses {kisi}','Yeni sunucu daha sakin; dinleyiciler eskisinin kızgınlığını özledi.'],
  ['{city} kadınlar birliği futbol turnuvası düzenliyor','Kazanan takıma gülden yapılmış bir top verilecek. Gülün dikeni de maça dâhil.'],
  ['Lokallerde dedikodu: Bir kulüp başkanı “kararını verdi”','Hangi başkan, hangi karar? Kimse bilmiyor ama herkes bildiği için susuyor.'],
  ['{kisi} şiir yazdı: “Atkımda memleket kokusu var”','Şiirin ikinci dörtlüğü hakeme ayrılmış; üçüncüsü yazılmamış, çünkü hakem yazdırmamış.'],
  ['Genç taraftarlar yeni şarkı yaptı: “{gun} Ligi”','Radyo şarkıyı reddetti, tribün ezberledi. Bu sıralar radyodan çok tribün dinleniyor.'],
  ['Hakem eski formalarını açık artırmaya çıkardı','Fiyatlar beklenenin altında kaldı. Alıcı çıkmadıkça “evrak” diyorlar.'],
  ['{city} bölgesinde futbol müzesinde “Kırmızı Çim” sergisi','İlk günden kuyruk. Girişte ayakkabıların çıkarılması gerektiği yazıyordu, kimse yazıyı okumadı.'],
  ['{kisi} ile {kisi} lokalde satranç oynadı, oyun {sayi} saat sürdü','Taraftarlar maçı izlemekten bıkmadı; bu kez biri “beraberlik” dedi, öteki “pat” diye cevap verdi.']],
 ilan:[
  ['{esnaf} {name}: “{slogan}”'],
  ['Satılık: {urun}, az kullanılmış. {gun} günü bakılabilir.'],
  ['Aranıyor: iyi bir {mevki}. Müracaat: kulüp lokali, saat 17:00.'],
  ['{city} bölgesinden {city} bölgesine kamyon tutulacak, {urun} taşınacak. Dostluk fiyatına.'],
  ['Kayıp: {yer} yakınında kırmızı atkı. Bulana çay ısmarlanır.'],
  ['{name} ailesi, maç bileti değişimi için {gun} günü lokalde olacak.'],
  ['Eski radyolar tamir edilir, yenileri yazılır. {name}.'],
  ['Pansiyon: tribüne beş dakika, kapıya dört. Sessiz oda mevcut.']]
};
/* üreticiye ekstra slot fonksiyonları (oyun tarafından doldurulur): city, kisi, name, sayi, pct */

/* ====== PİYASA BAŞLIK ÜRETİCİ ====== */
CNT.MKTX={
 up:['Borsa güne iyimser başladı: VBİ %{pct} artışla {vbi}','VBİ’de yükseliş: {vbi} puan','Yatırımcı yüzü güldü: VBİ %{pct} yükseldi','Piyasalarda ferahlık: VBİ {vbi}','Borsa hafif bir tebessümle kapandı: {vbi}','VBİ’de alıcılar baskın: %{pct} yükseliş'],
 up2:['Borsada coşku! VBİ %{pct} sıçradı: {vbi}','VBİ rekora koşuyor: {vbi} puan','Piyasalar bayram etti: VBİ %{pct} yükseldi'],
 dn:['Borsa hafif geriledi: VBİ %{pct} düşüşle {vbi}','VBİ’de yatay seyir: {vbi}','Yatırımcılar temkinli: VBİ {vbi}','Borsada satışlar sürüyor: VBİ %{pct} aşağıda','Piyasalar ağır: {vbi} puan'],
 dn2:['Borsada kara gün: VBİ %{pct} çöktü','VBİ sert düştü: {vbi} puan, alarm zilleri çalıyor','Piyasalarda panik havası: VBİ {vbi}'],
 body:['Uzmanlar {r}; esnaf ise “ekmek fiyatına bakıyoruz” diyor.','Kapanış öncesi işlem hacmi dar kaldı: yatırımcılar {r}.','Borsa memuru “bugünkü rakamlar yarın başka olabilir” dedi, kimse itiraz etmedi. Piyasa {r}.','Analistler {r} yorumunu yaptı; kahveler üçüncü kez yenilendi.','Sanayi hisseleri hareketli, spor hisseleri sakin. Genel hava: {r}.','Salonda “{r}” cümlesi gün boyu dolaştı.']
};

/* ====== KÖŞE ÜRETİCİ (burç, bulmaca) ====== */
CNT.KGEN={
 signs:['Koç','Boğa','İkizler','Yengeç','Aslan','Başak','Terazi','Akrep','Yay','Oğlak','Kova','Balık'],
 pred:['Telefon çalacak; açmak sizin kararınız.','Kapıdan bir gölge girebilir; şapkasına dikkat.','Kasadaki rakamlar şaşırtabilir, hesabı iki kez yapın.','Bu hafta tribün sizden yana ama sabırsız.','Eski bir dost bir iyilik isteyecek; “eski” kelimesine dikkat.','Bakanlığa karşı nazik kalın.','Cuma akşamı yağmur; şemsiyeniz yoksa kahve içilir.','Kaleciye güvenin ama kaleci kimseye güvenmesin.','Sizi izleyen biri var; belki tribün, belki başkası.','Uyku bu hafta kısa, düşünceler uzun.','Yeni bir imza, eski bir borcu hatırlatabilir.','Radyoyu açık tutun; haber yarım gelir.','Gazete bu sabah sizi sevmiyor, öğleden sonra barışırsınız.','Bir zarf, bir çay, bir sır: sırayla gelecek.','Hakemle göz göze gelirseniz önce siz gülümseyin.','Kulüp lokalinde duyduğunuz cümle başkasının olabilir.','Şaşırtıcı bir telefon: iyi mi kötü mü, söyleyemem.','Bugün kimseyi gece yarısı aramayın.','Taraftar atkısı rüzgâra karşı iyi bir fikir değil.','İmza atmadan önce kalemi sınayın.','Rakip başkan size gülümseyecek; gülümsemeyi sayın.','Bir sürpriz tribünden değil, kapıdan gelecek.','Sınır haberleri bu hafta size yakın olabilir.','Bir mektup gecikecek ama yerini bulacak.'],
 bul:[['KALECİ','Kalesini koruyan (eldiven giyer)'],['TRİBÜN','Maçın en gürültülü yeri'],['HAKEM','Düdüğü çalan, kimse sevmeyen'],['FORMA','Oyuncuya numara veren giysi'],['PENALTI','Altı yarda ya da on bir metre; sonu sessizlik'],['KORNER','Köşeden atılan'],['DERBİ','Şehrin ikiye bölündüğü maç'],['STAT','Tribünü ve çimi olan yapı'],['KUPA','Şampiyonun elinde parlayan'],['ATKI','Boyundan çıkmayan taraftar rengi'],['BAYRAK','Rüzgârda dalgalanan'],['BİLET','Kapıdan geçmenin kâğıdı'],['KAPTAN','Kolunda bantla yürüyen'],['HOCA','Yan çizgide sürekli bağıran'],['ANTRENÖR','Çalıştıran kişi'],['GOL','Fileleri havalandıran'],['OFSAYT','Tribünün anlamadığı kural'],['ORTA SAHA','Oyunun kalbi (9 harf, ortasında boşluk)'],['TELEFON','Başkanın masasında çalan'],['GAZETE','Sabah bırakılan, akşam konuşulan'],['ZARF','İçindekiyle değer kazanan'],['ŞAPKA','Bazı misafirleri tanıtan'],['TELSİZ','Antenli konuşma aleti'],['SAYI','Gazetenin her gün değişeni'],['LOKAL','Maç sonrası dedikodu yeri']]
};

/* ---------- SPONSORLAR (görselli firmalar; para hesabı oyun.html içindeki spCeil/spGen) ---------- */
CNT.SPONSOR={
 firms:[
  {id:'kestrel',slot:'uretici',tur:'devlet',k:.9,ad:'Kestrel Spor Mamulleri',img:'sp_kestrel.jpg',info:'Devlet spor mamulleri kombinası. Forma, eşofman ve çorabı tek fabrikadan çıkarır; renk seçme hakkı yoktur.',fx:{hukumet:1}},
  {id:'mirova',slot:'uretici',tur:'devlet',k:.85,ad:'Mirova Tekstil',img:'sp_mirova.jpg',info:'Kumaşı en ucuza dokuyan, en geç teslim eden kombina. Sözleşmeyi bölge sekreteri imzalatır.',fx:{hukumet:1}},
  {id:'zenda',slot:'uretici',tur:'ozel',k:1.1,ad:'Zenda Atletik',img:'sp_zenda.jpg',info:'Dışarıdan ayakkabı ve malzeme getiren lisanslı özel firma. Kaliteli ama gümrükte hep bir sorun çıkar.',fx:{yonetim:1,hukumet:-1}},
  {id:'arden',slot:'uretici',tur:'ozel',k:1,ad:'Arden & Oğulları',img:'sp_arden.jpg',info:'Üç kuşaktır terzilik yapan aile dükkânı. Küçük ama düzenli; forma dikişleri meşhurdur.',fx:{yonetim:1}},
  {id:'komur',slot:'on',tur:'devlet',k:.9,ad:'Merkez Kömür Kurumu',img:'sp_merkez_komur.jpg',info:'Madenci kasabalarının dev kurumu. Formada adı olsun, işçi tribünü sevinsin ister.',fx:{hukumet:2,taraftar:1}},
  {id:'demir',slot:'on',tur:'devlet',k:1,ad:'Ulusal Demiryolları',img:'sp_demiryollari.jpg',info:'Deplasman vagonları bedavadan, ama istasyon müdürü maçlara biletsiz gelecek.',fx:{hukumet:2}},
  {id:'banka',slot:'on',tur:'devlet',k:1.15,ad:'Halk Bankası',img:'sp_halk_bankasi.jpg',info:'Kasası dolu, imzası yavaş. Şubelerin vitrinine takım afişi asılacak.',fx:{hukumet:2,yonetim:1}},
  {id:'hava',slot:'on',tur:'devlet',k:1.1,ad:'Drazovya Hava Yolları',img:'sp_hava_yollari.jpg',info:'Yurtdışı kamp ve maçlar için indirimli bilet. Tek şart: formada kanat ve yıldız yan yana.',fx:{hukumet:2}},
  {id:'belmar',slot:'on',tur:'ozel',k:1.05,ad:'Belmar Çelik',img:'sp_belmar_celik.jpg',info:'Çelik işleyen lisanslı özel firma. Parası düzenli, patronu soru sormayı sever.',fx:{yonetim:1,hukumet:-1}},
  {id:'valken',slot:'on',tur:'ozel',k:1.2,ad:'Valken Likör',img:'sp_valken_likor.jpg',info:'Etiketinde yıldız olan özel bir likör evi. Tribünde pano ve locada ikram ister.',fx:{yonetim:1,mafya:1,hukumet:-1}},
  {id:'maruk',slot:'on',tur:'ozel',k:.95,ad:'Maruk Radyo',img:'sp_maruk_radyo.jpg',info:'Radyo ve elektronik üreten özel atölye. Maçlar radyoda ücretsiz anons edilecek.',fx:{taraftar:1,hukumet:-1}},
  {id:'sigorta',slot:'kol',tur:'devlet',k:1,ad:'Ulusal Sigorta Kurumu',img:'sp_ulusal_sigorta.jpg',info:'Kol bandına şemsiye amblemi; karşılığında sezon boyu “güvence” sloganı.',fx:{hukumet:1}},
  {id:'cimento',slot:'kol',tur:'devlet',k:.9,ad:'Devlet Çimento',img:'sp_devlet_cimento.jpg',info:'Stat çevresindeki inşaatlara çimento da bu kurumdan gelir. Hesaplar iç içedir.',fx:{hukumet:1}},
  {id:'saat',slot:'kol',tur:'ozel',k:1.1,ad:'Tavan Saat',img:'sp_tavan_saat.jpg',info:'Cep saati atölyesi. Küçük ama prestijli; maç saatini hep kendi saatinden okutur.',fx:{yonetim:1}},
  {id:'sabun',slot:'kol',tur:'ozel',k:.85,ad:'Lemko Sabun',img:'sp_lemko_sabun.jpg',info:'Sabun ve yağ üreticisi. Parası az, işi sağlam; taraftara sabun dağıtımı ister.',fx:{taraftar:1}}
 ],
 ex:['Halk Fırını','Köşe Kahvesi','Mahalle Bakkalı','Çarşı Berberleri','Nalbant Kardeşler','Gece Lokantası','Yeni Manav','Pazar Kasaplar Birliği','Demirci Sokağı Esnafı','Liman Balıkçıları','Eczane Birliği','Kitapçı Rıfat']
};
CNT.REACT.push(
 {id:'r_sp_dr',need:'sp_devlet_resmi',gap:[14,30],cat:'mag',prio:2,h:'Forma göğsünde kurum, gazete sayfasında fotoğraf',b:'Bakanlık yetkilisi imza töreninde “spor halkındır” dedi. Salonun yarısı kendisini zaten tanıyordu.'},
 {id:'r_sp_or',need:'sp_ozel_resmi',gap:[14,30],cat:'eko',prio:2,h:'Özel sponsor: “Kâr değil, gönül” diyen tüccar ilk kez gülümsedi',b:'Tüccar, formaya adını yazdırmanın “yatırım değil, hayırseverlik” olduğunu söyledi. Yanındaki muhasebeci not almadı.'}
);

/* ---------- MAĞAZA (taraftar ürünleri; stok, fiyat ve satış kuralları oyun.html içinde shop*) ----------
   alis = birim alış maliyeti, adil = adil satış fiyatı, rate = maç başına seyirci başına talep (adil fiyatta), ozel:'sigara' = makam ürünü (satılmaz, başkan alır) */
CNT.SHOP=[
 {id:'forma',ad:'Forma',img:'urun_forma.jpg',alis:38,adil:70,rate:.015,info:'Replika forma. Pahalı ama tribünün gözdesi; sezon başında en çok satan kalem.'},
 {id:'atki',ad:'Atkı',img:'urun_atki.jpg',alis:6,adil:14,rate:.08,info:'Yün atkı. Soğuk maçların vazgeçilmezi; kış aylarında fiyatını kaldırır.'},
 {id:'rozet',ad:'Rozet',img:'urun_rozet.jpg',alis:1.2,adil:3,rate:.12,info:'Emaye rozet. Ucuz, her yaşa uygun, ilk alışverişin adresi.'},
 {id:'bayrak',ad:'Bayrak',img:'urun_bayrak.jpg',alis:5,adil:12,rate:.05,info:'Tribün bayrağı. Derbilerde tükenir, normal maçlarda depoda kalır.'},
 {id:'sapka',ad:'Şapka',img:'urun_sapka.jpg',alis:7,adil:16,rate:.05,info:'Takım renginde kasket. İşçi tribününün tercihi.'},
 {id:'termos',ad:'Termos çay',img:'urun_termos.jpg',alis:9,adil:20,rate:.12,info:'Maç başı sıcak çay. Taraftar çayın zamlanmasını hiç affetmez.'},
 {id:'cekirdek',ad:'Çekirdek',img:'urun_cekirdek.jpg',alis:.5,adil:1.5,rate:.28,info:'Kese çekirdek. Tribünün gerçek para makinesi, adedi bol, kârı ince.'},
 {id:'program',ad:'Maç programı',img:'urun_program.jpg',alis:1,adil:3,rate:.18,info:'Kadroların yazılı olduğu maç programı. Okuyan az, alan çok.'},
 {id:'limonata',ad:'Limonata',img:'urun_limonata.jpg',alis:2.5,adil:6,rate:.1,info:'Şişe limonata. Sıcak günlerde fiyatını esnetebilirsin.'},
 {id:'sigara',ad:'Sigara paketi',img:'urun_sigara.jpg',alis:60,adil:60,rate:0,ozel:'sigara',info:'Makamın sigara stoğu. Paketi 20 adet; stres yükselince küllüğe gider.'}
];
CNT.REACT.push(
 {id:'r_mg_pahali',need:'magaza_pahali',gap:[2,6],cat:'mag',prio:3,h:'Tribünde çay zammına homurtu: “Bardak küçüldü, fiyat büyüdü”',b:'Taraftar kulüp mağazasının fiyatlarını sorguluyor. Yönetim “maliyetler arttı” demekle yetindi.',fx:{taraftar:-1}},
 {id:'r_mg_stok',need:'stok_bitti',gap:[2,6],cat:'mag',prio:2,h:'Kulüp mağazasında raflar boş kaldı',b:'Maç günü atkı, çekirdek ve çay tükendi; kuyrukta bekleyenler eli boş döndü. Mağaza sorumlusu “talebi hafife aldık” dedi.'}
);
CNT.REACT.push(
 {id:'r_sampiyon',need:'sampiyon',gap:[0,3],cat:'mag',prio:5,h:'ŞAMPİYON! Şehir sokağa döküldü',b:'Sezon bitti, kupa şehrin. Başkan balkona çıktı, tribün ayağa kalktı. Kutlamanın faturasını kimin ödeyeceği henüz belli değil.',fx:{taraftar:2}},
 {id:'r_kume',need:'kume',gap:[0,3],cat:'sinir',prio:5,h:'Küme düştük: tribünde sessizlik, kapıda kalabalık',b:'Sezonun son haftasında umutlar da bitti. Taraftar kulüp binasının önünde toplandı. Yönetim kurulu “olağanüstü toplantı” duyurdu.',fx:{yonetim:-2}}
);
//#END icerik.js
