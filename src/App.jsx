import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Search, ShoppingBag, Menu, X, Award, Book, Camera, Heart, ShoppingCart, Minus, Plus, ArrowLeft } from 'lucide-react';

const PeterSandersWebsite = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentSlide, setCurrentSlide] = useState(() => Math.floor(Math.random() * 34));
  const [scrolled, setScrolled] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartQuantity, setCartQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('medium');
  const [currentExhibitionSlide, setCurrentExhibitionSlide] = useState(0);

  const exhibitionImages = [
    "https://res.cloudinary.com/df1qocyat/image/upload/v1768421893/DSC_3395_joym2e.jpg",
    "https://res.cloudinary.com/df1qocyat/image/upload/v1768421849/Screenshot_2026-01-14_at_12.17.21_PM_oqg7gn.png",
    "https://res.cloudinary.com/df1qocyat/image/upload/v1768421811/Screenshot_2026-01-14_at_12.16.36_PM_schzci.png",
    "https://res.cloudinary.com/df1qocyat/image/upload/v1768421696/DSC_2724_tfsfub.jpg",
    "https://res.cloudinary.com/df1qocyat/image/upload/v1768421689/ICON_n0mlna.jpg",
    "https://res.cloudinary.com/df1qocyat/image/upload/v1768421689/DSC_3497_igdfui.jpg",
    "https://res.cloudinary.com/df1qocyat/image/upload/v1768421689/DSC_3423_copy_c4qzju.jpg",
    "https://res.cloudinary.com/df1qocyat/image/upload/v1768421689/itsott_05_fopiak.jpg",
    "https://res.cloudinary.com/df1qocyat/image/upload/v1768421688/DSC_8212Faisal-1_copy_dna98f.jpg"
  ];

  const slides = [
    { id: 1, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419960/peter-sanders-slider49_eqpird.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 2, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419960/peter-sanders-slider51_pgduyy.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 3, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419960/peter-sanders-slider50_lldwpx.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 4, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419960/peter-sanders-slider46_ncqo90.jpg", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 5, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419959/peter-sanders-slider48_dcsebk.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 6, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419959/peter-sanders-slider47_tpeacz.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 7, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419959/peter-sanders-slider43_zsl2cu.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 8, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419959/peter-sanders-slider42_x3dfes.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 9, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419958/peter-sanders-slider40_cwwa2f.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 10, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419957/peter-sanders-slider39_nlecpo.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 11, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419957/peter-sanders-slider37_tiytia.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 12, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419957/peter-sanders-slider38_vuyddq.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 13, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419957/peter-sanders-slider35_kvyeot.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 14, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419957/peter-sanders-slider31_rmnulv.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 15, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419957/peter-sanders-slider36_ayhzni.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 16, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419955/peter-sanders-slider19_o3e3ed.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 17, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419956/peter-sanders-slider30_jncbhw.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 18, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419955/peter-sanders-slider29_fev5j4.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 19, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419955/peter-sanders-slider26_fprudb.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 20, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419955/peter-sanders-slider24_rqtfvx.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 21, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419955/peter-sanders-slider21_dy0zbi.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 22, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419955/peter-sanders-slider14_lxprys.jpg", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 23, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419955/peter-sanders-slider7_sqevdq.jpg", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 24, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419955/peter-sanders-slider23_zwoy3j.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 25, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419954/peter-sanders-slider11_m5pxgi.jpg", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 26, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419954/peter-sanders-slider3_ggugvi.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 27, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419954/peter-sanders-slider17_p0xfif.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 28, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419954/1peter-sanders-slider44_dlqcxo.jpg", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 29, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419953/peter-sanders-slider10_wmgzwh.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 30, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419954/peter-sanders-slider12_q09irt.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 31, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419953/peter-sanders-slider16_aa6cmd.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 32, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419953/peter-sanders-slider5_jifkov.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 33, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768419953/peter-sanders-slider18_sjpjq1.webp", color: "from-gray-700 via-gray-600 to-gray-800" },
    { id: 34, imageUrl: "https://res.cloudinary.com/df1qocyat/image/upload/v1768442807/icons-2_sgt04h.jpg", color: "from-gray-700 via-gray-600 to-gray-800" }
  ];

  const collections = [
    {
      id: 'sixties',
      name: "60's and Musicians",
      description: "Iconic photographs from London's 1960s music scene, featuring legendary artists at the peak of their careers.",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768366869/1_rsanoy.png"
    },
    {
      id: 'subcontinent',
      name: "Asian Subcontinent",
      description: "India, Pakistan and Bangladesh - documenting diverse Muslim communities and rich cultural traditions.",
      color: "from-rose-700 to-pink-800",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768370040/Asian_Sub_k6vbe1.webp"
    },
    {
      id: 'maghreb',
      name: "The Maghreb",
      description: "North African life and landscapes from Morocco to Tunisia, capturing markets, medinas and daily life.",
      color: "from-orange-700 to-red-800",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768370039/The_Maghreb_zlwoel.webp"
    },
    {
      id: 'eastafrica',
      name: "East Africa",
      description: "Documenting Islamic culture and traditions across East African communities.",
      color: "from-amber-800 to-yellow-900",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768370039/East_Africa_xma7ds.webp"
    },
    {
      id: 'fareast',
      name: "Far East",
      description: "Muslim communities of Southeast Asia and the Pacific, capturing diverse cultural expressions of faith.",
      color: "from-teal-700 to-cyan-800",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768370039/Far_East_avuabd.webp"
    },
    {
      id: 'silk',
      name: "The Silk Route",
      description: "Following ancient trade routes through Central Asia and China, documenting Muslim communities along the way.",
      color: "from-cyan-800 to-blue-900",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768370040/the_silk_route_gn1czh.webp"
    },
    {
      id: 'europe',
      name: "Muslim Europe",
      description: "Islamic heritage and contemporary Muslim life across European nations.",
      color: "from-slate-700 to-gray-800",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768370040/muslim_europe_la1pcn.webp"
    },
    {
      id: 'sacred',
      name: "Sacred Earth",
      description: "Journey through the holiest sites of Islam, from the Grand Mosque in Mecca to ancient pilgrimage routes across the Muslim world.",
      color: "from-emerald-800 to-green-900",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768370041/sacred_earth_rjz4ep.webp"
    },
    {
      id: 'middle',
      name: "The Middle East",
      description: "From the Arabian Peninsula to the Levant, capturing the heart of the Islamic world.",
      color: "from-yellow-700 to-amber-800",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768370040/the_middle_east_liegnk.webp"
    },
    {
      id: 'architecture',
      name: "Architecture",
      description: "Stunning Islamic architecture from mosques and madrasas to palaces and mausoleums.",
      color: "from-blue-800 to-indigo-900",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768437216/morocco_02_vxomub.jpg"
    },
    {
      id: 'portraits',
      name: "Portraits",
      description: "Intimate portraits capturing the dignity, wisdom and humanity of people across the Islamic world.",
      color: "from-amber-700 to-orange-800",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768370039/portraits_dfttfu.webp"
    },
    {
      id: 'imilchil',
      name: "Imilchil Wedding Festival",
      description: "Documenting the famous Berber wedding festival in the Atlas Mountains of Morocco.",
      color: "from-fuchsia-700 to-purple-800",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768370039/imilchil_wedding_festival_uo7zoj.webp"
    },
  ];

  const generateGalleryImages = (collectionId) => {
    // Real images for 60s and Musicians collection
    if (collectionId === 'sixties') {
      const musiciansImages = [
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440158/musicians_13_aivprs.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440156/musicians_12_lttj14.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440154/musicians_11_m2o05t.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440154/musicians_11_m2o05t.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440123/musicians_07_mrydjm.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440121/musicians_08_bpggwp.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440119/musicians_05_bqjums.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440117/musicians_09_fxtu8k.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440114/musicians_06_lpq5lg.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440112/musicians_02_jjpxow.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440110/musicians_04_vukksc.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440108/musicians_03_bh1jtk.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768440106/musicians_01_pwexov.jpg"
      ];

      return musiciansImages.map((url, i) => ({
        id: i,
        title: `60's and Musicians ${i + 1}`,
        location: "London",
        year: "1960s",
        imageUrl: url
      }));
    }

    if (collectionId === 'eastafrica') {
      const eastAfricaImages = [
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446820/zanzibar_03_lmnfqi.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446819/zanzibar_02_tx5bnd.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446819/zanzibar_01_cnvz1q.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446818/kenya_11_jsjev9.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446817/kenya_12_ahjgg3.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446816/kenya_14_mmn2rh.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446815/kenya_10_vhmqkc.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446814/kenya_13_egmzgv.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446813/kenya_04_bn0hbt.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446812/kenya_07_tmfdk1.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446811/kenya_09_kwqpzw.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446810/kenya_05_potxwm.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446810/kenya_03_bqoefs.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446810/kenya_02_cnbux3.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446808/kenya_08_eyoict.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446808/kenya_01_jg8xej.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446808/kenya_06_buapqv.jpg"
      ];

      return eastAfricaImages.map((url, i) => ({
        id: i,
        title: `East Africa ${i + 1}`,
        location: "East Africa",
        year: "various",
        imageUrl: url
      }));
    }

    if (collectionId === 'subcontinent') {
      const subcontinentImages = [
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446988/The-Art-of-Seeing-Searching-for-Light_rt90xz.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446987/india_22_rhay6v.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446986/india_21_nlqyrl.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446986/india_21_nlqyrl.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446985/india_20_r4yogh.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446984/india_18_ieuvxp.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446983/ind_de_sad_030_wsnxl5.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446982/ind_ab_pat_001-RGB-Dark-510x741_bxndwv.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446980/ind_wh_peo_006_rfxdqb.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446979/ind_de_ras_014_biyrdy.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446978/DSC_1098-1-copy-copy-688x1030-1-510x764_dhreq9.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446977/DSC_0887-1-copy-copy-688x1030-1-510x764_e4rnuv.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446976/16a-Elderly-lady-in-Andhra-Pradesh-Puttaparthi-S.India-1-copy_ntfbbd.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446975/7a-Gypsy-Andhra-Pradesh-Puttaparthi-S.India-1-copy_ogsnyy.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446974/15a-Andhra-Pradesh-Puttaparthi-S.India-1-copy_vpxbnd.webp",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768446973/3d-Sikh-Colony-Beas-N.India-1_ua5fn2.webp"
      ];

      return subcontinentImages.map((url, i) => ({
        id: i,
        title: `Asian Subcontinent ${i + 1}`,
        location: "Asian Subcontinent",
        year: "various",
        imageUrl: url
      }));
    }

    // Real images for Sacred Earth collection
    if (collectionId === 'maghreb') {
      const maghrebImages = [
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422130/morocco_31_ywo5ko.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422127/morocco_32_urzpoh.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422127/morocco_30_kjl2w9.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422126/morocco_29_tbxwx6.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422125/morocco_28_zfivzw.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422124/morocco_27_wai8pa.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422124/morocco_26_gohkqc.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422123/morocco_25_ue5xgg.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422123/morocco_24_xusabo.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422122/morocco_23_ybhf9h.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422121/morocco_22_lavioh.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422121/morocco_21_rxofkv.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422120/morocco_20_jmcozq.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422119/morocco_19_ajw78z.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422119/morocco_18_icjsvj.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422118/morocco_17_xz6bab.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422118/morocco_16_jlnum4.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422117/morocco_15_x17e9b.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422117/morocco_14_gtw87i.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422116/morocco_13_g7romm.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422115/morocco_12_xj8qj4.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422115/morocco_11_jhtc8k.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422114/morocco_10_l9sr3z.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422114/morocco_09_t0qj5v.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422113/morocco_04_tpvb4p.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422112/morocco_08_cbphpm.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422112/morocco_03_lpmza9.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422111/morocco_07_fr8eon.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422111/morocco_01_p2e16b.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422111/morocco_02_jisbhz.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422110/morocco_05_mrgway.jpg",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768422109/morocco_06_bncxb3.jpg"
      ];

      return maghrebImages.map((url, i) => ({
        id: i,
        title: `Maghreb ${i + 1}`,
        location: "The Maghreb",
        year: "various",
        imageUrl: url
      }));
    }

    if (collectionId === 'sacred') {
      const sacredEarthImages = [
        'https://cdn.hasselblad.com/0ee5b756-d9b1-4365-865e-a22b652a196c_snaking.jpg',
        'https://cdn.hasselblad.com/hasselblad-com/b9bec502-e0f8-4f42-b2e1-fda830c67c13_8b568004bdba3dba6910592e45bd9b3ef57d0dd3_cover---courtous.jpg',
        'https://cdn.hasselblad.com/c7dcc48b-0eee-4b5b-aa0a-86040c28f260_hokkaido+39.jpg',
        'https://cdn.hasselblad.com/hasselblad-com/39f45d99-07eb-4ddc-9641-2aa3e5ba4c61_Pa%C3%ADs+Tropical_x2000.jpg'
      ];

      // Create 16 images (4x4 grid) by repeating the 4 images
      return Array.from({ length: 16 }, (_, i) => ({
        id: i,
        title: `Sacred Earth ${i + 1}`,
        location: "Sacred Site",
        year: "2024",
        imageUrl: sacredEarthImages[i % 4]
      }));
    }

    // Placeholder colors for other collections
    const colors = {
      portraits: ['from-amber-600 to-orange-700', 'from-orange-600 to-red-600', 'from-yellow-600 to-amber-700'],
      architecture: ['from-blue-600 to-indigo-700', 'from-indigo-600 to-purple-700', 'from-cyan-600 to-blue-700'],
      maghreb: ['from-orange-600 to-red-700', 'from-red-600 to-pink-700', 'from-amber-600 to-orange-700'],
      subcontinent: ['from-purple-600 to-pink-700', 'from-pink-600 to-rose-700', 'from-fuchsia-600 to-purple-700'],
      rock: ['from-red-600 to-pink-700', 'from-pink-600 to-fuchsia-700', 'from-rose-600 to-red-700'],
      silk: ['from-cyan-600 to-blue-700', 'from-blue-600 to-indigo-700', 'from-sky-600 to-cyan-700'],
      middle: ['from-yellow-600 to-amber-700', 'from-amber-600 to-orange-700', 'from-orange-600 to-yellow-600']
    };

    const collectionColors = colors[collectionId] || ['from-emerald-600 to-teal-700', 'from-green-700 to-emerald-800', 'from-teal-600 to-cyan-700'];

    return Array.from({ length: 25 }, (_, i) => ({
      id: i,
      title: `Image ${i + 1}`,
      location: "Location Name",
      year: "2010",
      color: collectionColors[i % collectionColors.length]
    }));
  };

  const products = [
    {
      id: 1,
      title: "HEAVEN, EARTH and THE TEN THOUSAND THINGS",
      subtitle: "The Lives of the Muslims in China",
      price: 85,
      description: "Over a period of twelve years, internationally acclaimed photographer Peter Sanders travelled throughout China to capture images of Chinese Muslims and their unique spiritual culture. The project has taken 25 years to bring to fruition.",
      specs: ["Hardcover", "Over 300 pages", "Full color photographs", "Published 2024"],
      type: "Book",
      color: "from-amber-900 to-orange-950",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768427938/heaven_s5bet4.jpg",
      galleryImages: [
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768522983/Screenshot_2026-01-15_at_4.20.40_PM_cclf2e.png",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768522984/Screenshot_2026-01-15_at_4.20.48_PM_zlsyah.png",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768522984/Screenshot_2026-01-15_at_4.21.00_PM_gf2xuu.png",
        "https://res.cloudinary.com/df1qocyat/image/upload/v1768522986/Screenshot_2026-01-15_at_4.21.11_PM_gatoo4.png"
      ]
    },
    {
      id: 2,
      title: "Meetings with Mountains",
      subtitle: "Encounters with Saints and Sages of the Islamic World",
      price: 65,
      description: "For nearly one half a century acclaimed British photographer Peter Sanders has traveled the earth to capture images of the saints of Islam. A fifty-year project with a foreword by His Holiness the Dalai Lama.",
      specs: ["Book Pages: 385", "Size: 30.5cm x 30.5cm", "Weight: 3 Kilo", "Published 2023"],
      type: "Book",
      color: "from-teal-900 to-cyan-950",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768427943/mountains_bwrakm.png"
    },
    {
      id: 3,
      title: "Art of Integration",
      subtitle: "Muslims in British Life",
      price: 30,
      description: "A graceful and visually poetic reminder that Muslims have been part of British life for well over a century and have made an important contribution to the United Kingdom's rich cultural diversity.",
      specs: ["Full color photography", "Cultural documentation", "Contemporary Britain", "Published 2022"],
      type: "Book",
      color: "from-blue-800 to-indigo-900",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768427937/art_of_integration_kxolae.jpg"
    },
    {
      id: 4,
      title: "In the Shade of the Tree",
      subtitle: "Islamic Heritage Photography",
      price: 30,
      description: "A visual journey through Islamic heritage and sacred spaces, capturing the spiritual essence of Muslim communities around the world.",
      specs: ["Hardcover", "Full color photographs", "Cultural heritage", "Published 2021"],
      type: "Book",
      color: "from-emerald-900 to-teal-950",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768429009/Screenshot_2026-01-14_at_2.16.38_PM_elbmlz.png"
    },
    {
      id: 5,
      title: "An Odyssey of Peace, Searching for Light",
      subtitle: "Spiritual Photography",
      price: 50,
      description: "A photographic exploration of spiritual traditions and peaceful coexistence across cultures and faiths.",
      specs: ["Hardcover", "Premium quality paper", "Full color throughout", "Published 2020"],
      type: "Book",
      color: "from-purple-800 to-indigo-900",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768428191/Screenshot_2026-01-14_at_2.03.04_PM_nhj5ch.png"
    },
    {
      id: 6,
      title: "EXEMPLARS FOR OUR TIME",
      subtitle: "Full Set - 9 Books",
      price: 195,
      description: "Complete collection of nine books focusing on individual saintly exemplars, exploring their lives as sources of guidance and inspiration.",
      specs: ["9 book set", "Hardcover editions", "Comprehensive collection", "Full color photography"],
      type: "Book",
      color: "from-slate-700 to-gray-900",
      image: "https://res.cloudinary.com/df1qocyat/image/upload/v1768427942/exemplars_l1bgdv.jpg"
    },

  ];

  const timeline = [
    {
      decade: "1960s",
      title: "Rock and Roll London",
      description: "Began career as one of London's leading music photographers, capturing iconic images of Jimi Hendrix, Bob Dylan, The Rolling Stones.",
      achievements: ["Photographed major rock concerts", "Images became classics", "Worked with top publications"]
    },
    {
      decade: "1970s",
      title: "Spiritual Journey Begins",
      description: "Traveled through India and Morocco. In 1971, obtained rare permission to photograph the Hajj.",
      achievements: ["First major documentation of Hajj", "Converted to Islam", "Began Islamic photography"]
    },
    {
      decade: "1980s-1990s",
      title: "Documenting the Islamic World",
      description: "Dedicated decades to photographing Muslim communities across continents.",
      achievements: ["Published first major books", "Exhibitions worldwide", "Established reputation"]
    },
    {
      decade: "2000s-Present",
      title: "Legacy and Education",
      description: "Continued documentation while focusing on major book projects and teaching workshops.",
      achievements: ["Meetings with Mountains project", "Art of Seeing workshops", "MOSAIC Ambassador"]
    }
  ];

  useEffect(() => {
    if (currentPage === 'home') {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 4000);
      return () => clearInterval(timer);
    }
  }, [currentPage, slides.length]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (currentPage === 'exhibitions') {
      const timer = setInterval(() => {
        setCurrentExhibitionSlide((prev) => (prev + 1) % exhibitionImages.length);
      }, 4000);
      return () => clearInterval(timer);
    }
  }, [currentPage, exhibitionImages.length]);

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      // 1. Lightbox Navigation
      if (lightboxOpen && lightboxImage?.images) {
        if (e.key === 'ArrowLeft') {
          setLightboxImage(prev => ({
            ...prev,
            currentIndex: (prev.currentIndex - 1 + prev.images.length) % prev.images.length
          }));
        } else if (e.key === 'ArrowRight') {
          setLightboxImage(prev => ({
            ...prev,
            currentIndex: (prev.currentIndex + 1) % prev.images.length
          }));
        } else if (e.key === 'Escape') {
          closeLightbox();
        }
      }
      // 2. Homepage Carousel Navigation
      else if (currentPage === 'home') {
        if (e.key === 'ArrowLeft') {
          setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
        } else if (e.key === 'ArrowRight') {
          setCurrentSlide(prev => (prev + 1) % slides.length);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, lightboxImage, currentPage, slides.length]);

  const openLightbox = (image) => {
    setLightboxImage(image);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setLightboxImage(null);
  };

  const navigateTo = (page, data = null) => {
    setCurrentPage(page);
    if (page === 'collection') setSelectedCollection(data);
    if (page === 'product') {
      setSelectedProduct(data);
      setSelectedSize(data.sizes ? data.sizes[0].name : 'medium');
      setCartQuantity(1);
    }
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  };

  const getCurrentPrice = () => {
    if (selectedProduct?.sizes) {
      const size = selectedProduct.sizes.find(s => s.name === selectedSize);
      return size?.price || selectedProduct.price;
    }
    return selectedProduct?.price || 0;
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <nav className="sticky top-0 left-0 right-0 z-50 bg-white shadow-sm">
        <div className="w-full px-6 py-4 md:px-12">
          <div className="flex items-center justify-between">
            <div
              onClick={() => navigateTo('home')}
              className="text-xl tracking-wider font-light cursor-pointer text-gray-900 transition-colors duration-300"
            >
              PETER SANDERS
            </div>

            <div className="hidden md:flex items-center space-x-8">
              {[
                { label: 'Portfolio', page: 'work' },
                { label: 'About', page: 'about' },
                { label: 'Shop', page: 'shop' },
                { label: 'Foundation', page: 'foundation' },
                { label: 'Exhibitions', page: 'exhibitions' },
                { label: 'Interviews', page: 'interviews' },
                { label: 'Contact', page: 'contact' }
              ].map((item) => (
                <button
                  key={item.page}
                  onClick={() => navigateTo(item.page)}
                  className="text-sm tracking-wide text-gray-900 hover:opacity-70 transition-opacity"
                >
                  {item.label}
                </button>
              ))}
              <ShoppingBag className="w-5 h-5 cursor-pointer text-gray-900 hover:opacity-70 transition-opacity" />
            </div>
          </div>
        </div>

      </nav>

      {currentPage === 'home' && (
        <div>
          <section className="relative h-screen overflow-hidden">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'
                  }`}
              >
                {/* Real image with fallback */}
                {slide.imageUrl ? (
                  <img
                    src={slide.imageUrl}
                    alt={slide.title}
                    className="absolute inset-0 w-full h-full object-cover"
                    onError={(e) => {
                      console.error('Image failed to load:', slide.imageUrl);
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'block';
                    }}
                  />
                ) : (
                  <div className={`absolute inset-0 bg-gradient-to-br ${slide.color}`} />
                )}
              </div>
            ))}

            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
              className="absolute left-6 top-1/2 -translate-y-1/2 text-white hover:opacity-70 transition-opacity z-10"
            >
              <ChevronLeft className="w-10 h-10 drop-shadow-lg" />
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-white hover:opacity-70 transition-opacity z-10"
            >
              <ChevronRight className="w-10 h-10 drop-shadow-lg" />
            </button>
          </section>

          <section className="py-24 px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-light mb-8 leading-tight">
                Photography shaped by meaning, faith, and tradition
              </h2>
              <p className="text-lg md:text-xl font-light leading-relaxed text-gray-600">
                From the cultural upheaval of the 1960s to the sacred landscapes of the Muslim world, Peter Sanders' photography reflects an enduring pursuit of meaning. What began with documenting artists seeking truth evolved into a decades-long engagement with faith, tradition, and everyday spiritual life, capturing communities shaped by dignity, compassion, and continuity.
              </p>
            </div>
          </section>

          <section className="py-24 px-6 bg-gray-50">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-end justify-between mb-12">
                <div>
                  <h2 className="text-3xl md:text-4xl font-light mb-2">Collections</h2>
                  <p className="text-gray-600 font-light">Explore photographic series by region and theme</p>
                </div>
                <button
                  onClick={() => navigateTo('work')}
                  className="hidden md:block text-sm hover:opacity-70 transition-opacity border-b border-gray-900 pb-1"
                >
                  View All →
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6 max-w-4xl mx-auto">
                {collections.slice(0, 4).map((collection, index) => {
                  const homepageImages = [
                    'https://res.cloudinary.com/df1qocyat/image/upload/v1768366869/1_rsanoy.png', // 60's and Musicians
                    'https://res.cloudinary.com/df1qocyat/image/upload/v1768366868/2_sbuuu6.png', // Asian Subcontinent
                    'https://res.cloudinary.com/df1qocyat/image/upload/v1768366868/morocco_11_eejpik.jpg', // Maghreb
                    'https://res.cloudinary.com/df1qocyat/image/upload/v1768366868/sudan_12_ashhfj.jpg' // East Africa
                  ];

                  return (
                    <div
                      key={collection.id}
                      className="group cursor-pointer"
                      onClick={() => navigateTo('collection', collection)}
                    >
                      <div className="aspect-square mb-4 overflow-hidden rounded border border-gray-200 bg-gray-100">
                        <img
                          src={homepageImages[index]}
                          alt={collection.name}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          onError={(e) => {
                            console.error('Collection image failed to load:', homepageImages[index]);
                            e.target.style.display = 'none';
                            e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center text-gray-300 text-sm font-light">Collection Image</div>';
                          }}
                        />
                      </div>
                      <h3 className="text-lg font-light mb-1 group-hover:opacity-70 transition-opacity">
                        {collection.name}
                      </h3>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div >
      )}

      {
        currentPage === 'work' && (
          <div className="pt-24 pb-24">
            <div className="max-w-7xl mx-auto px-6">
              <h1 className="text-4xl font-light mb-16">Collections</h1>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {collections.map((collection) => (
                  <div
                    key={collection.id}
                    className="cursor-pointer group"
                    onClick={() => navigateTo('collection', collection)}
                  >
                    <div className="aspect-square mb-4 overflow-hidden rounded border border-gray-200 bg-gray-100">
                      <img
                        src={collection.image}
                        alt={collection.name}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          console.error('Collection image failed to load:', collection.image);
                          e.target.style.display = 'none';
                          e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center text-gray-300 text-sm font-light">Collection Image</div>';
                        }}
                      />
                    </div>
                    <h3 className="text-xl font-light group-hover:opacity-70 transition-opacity">{collection.name}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )
      }

      {
        currentPage === 'collection' && selectedCollection && (
          <div className="pt-24 pb-24">
            <div className="max-w-7xl mx-auto px-6">
              <button onClick={() => navigateTo('work')} className="mb-8 flex items-center text-gray-600 hover:text-gray-900 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </button>
              <h1 className="text-4xl font-light mb-16">{selectedCollection.name}</h1>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
                {generateGalleryImages(selectedCollection.id).slice(0, 16).map((img, index) => (
                  <div key={img.id} onClick={() => openLightbox(img)} className="cursor-pointer group overflow-hidden w-full" style={{ aspectRatio: '1 / 1' }}>
                    {img.imageUrl ? (
                      // Real image for Sacred Earth
                      <div className="w-full h-full relative overflow-hidden bg-gray-200">
                        <img
                          src={img.imageUrl}
                          alt={img.title}
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center text-gray-400 text-xs">Image unavailable</div>';
                          }}
                        />
                      </div>
                    ) : (
                      // Placeholder with split design for other collections
                      <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 hover:from-gray-300 hover:to-gray-400 transition-all duration-300 relative">
                        <div className={`absolute inset-0 bg-gradient-to-r ${index % 2 === 0 ? 'from-gray-400 to-transparent' : 'from-transparent to-gray-400'}`}
                          style={{ clipPath: index % 2 === 0 ? 'polygon(0 0, 50% 0, 50% 100%, 0 100%)' : 'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)' }} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )
      }

      {
        currentPage === 'about' && (
          <div className="min-h-screen bg-white">
            <div className="grid md:grid-cols-2">
              {/* Large image on the left - full height */}
              {/* Large image on the left - reduced size */}
              {/* Large image on the left - increased size */}
              {/* Large image on the left - Fixed Size 448x560, Top Aligned */}
              <div className="h-screen sticky top-0 flex items-start justify-center bg-white hidden md:flex pt-24">
                <div className="w-[448px] h-[560px] relative shadow-2xl overflow-hidden flex-shrink-0">
                  <img
                    src="https://res.cloudinary.com/df1qocyat/image/upload/v1768423890/PETER_SANDERS_PIC_B_W_350_etmqmb.jpg"
                    alt="Peter Sanders"
                    className="absolute inset-0 w-full h-full object-cover grayscale"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center bg-gray-100"><div class="text-gray-400 text-xl font-light">Peter Sanders</div></div>';
                    }}
                  />
                </div>
              </div>

              {/* Text content on the right */}
              <div className="py-12 px-12 md:px-16 lg:px-24">
                <div className="max-w-2xl text-justify">
                  <h1 className="text-4xl md:text-5xl font-light mb-12 tracking-wide uppercase">
                    The Journey
                  </h1>

                  <div className="space-y-6 text-base leading-relaxed text-gray-800">
                    <p>
                      Peter Sanders is one of the most acclaimed Muslim photographers in the world. He has spent over 50 years on a remarkable journey, amassing a photographic archive of over 500,000 images. His work began with the rock icons of the late 60s and expanded to document the rich cultures and faiths of India, Japan, Saudi Arabia, Senegal, Morocco and the Islamic world. His deep spiritual exploration has allowed him to capture images that resonate profoundly, encapsulating the essence of his subjects.
                    </p>

                    <p>
                      Recognised as one of the 500 most influential Muslims globally, Peter is a leading voice in promoting a deeper understand of Islam in the Western world. As a permanent Ambassador for MOSAIC, a charity founded by HM King Charles, he has dedicated his life to bridging cultural divides.
                    </p>

                    <p>
                      In 2024, Peter produced a retrospective photographic exhibition of 100 images portraying his personal journey from the 1960’s to the present day. It was shown for eight months at Ithra Gallery, Dammam and was attended by over 300,000 visitors. He has received numerous awards for the work he has done.
                    </p>
                  </div>

                  <div className="flex gap-6 my-8">
                    <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                    </a>
                    <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                    </a>
                    <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                    </a>
                  </div>

                  <p className="text-sm text-gray-600 pt-6 border-t border-gray-200">
                    Peter is available for public (or virtual) presentations, photo-shoot bookings and licensing images.
                  </p>

                  <p className="text-sm text-gray-600">
                    If you're interested in working together, please get in touch via the contact page or email <a href="mailto:info@petersanders.com" className="underline hover:text-gray-900">info@petersanders.com</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )
      }


      {
        currentPage === 'shop' && (
          <div className="pt-24 pb-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
              <div className="mb-16 text-center">
                <h1 className="text-5xl md:text-6xl font-light mb-6">Shop</h1>
                <p className="text-xl text-gray-600 font-light max-w-3xl mx-auto">
                  Bring the stories of our world into your home.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="group cursor-pointer"
                    onClick={() => navigateTo('product', product)}
                  >
                    <div className="relative mb-4 overflow-hidden bg-gray-100">
                      {/* Product placeholder */}
                      {product.image ? (
                        <div className="aspect-square w-full relative">
                          <img
                            src={product.image}
                            alt={product.title}
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.parentElement.innerHTML = `<div class="w-full h-full bg-gradient-to-br ${product.color} flex items-center justify-center text-white/20 text-sm font-light">Book Cover</div>`;
                            }}
                          />
                        </div>
                      ) : (
                        <div className={`aspect-square w-full bg-gradient-to-br ${product.color} transition-opacity duration-500 group-hover:opacity-90 flex items-center justify-center`}>
                          <div className="text-white/20 text-sm font-light">Book Cover</div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-base font-light leading-tight group-hover:text-gray-600 transition-colors h-10 line-clamp-2">
                        {product.title}
                      </h3>

                      <p className="text-sm text-gray-500 font-light h-5 line-clamp-1">
                        {product.subtitle}
                      </p>

                      <p className="text-lg text-gray-900 font-light">
                        £{product.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )
      }

      {
        currentPage === 'product' && selectedProduct && (
          <div className="pt-24 pb-24 bg-white">
            <div className="max-w-6xl mx-auto px-6">
              <button
                onClick={() => navigateTo('shop')}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-12 transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <span className="font-light">Back to Shop</span>
              </button>

              <div className="grid md:grid-cols-2 gap-16">
                {/* Product image */}
                <div className="sticky top-24 h-fit">
                  {selectedProduct.image ? (
                    <div
                      className={`w-full aspect-square relative shadow-xl overflow-hidden bg-gray-100 ${selectedProduct.galleryImages ? 'cursor-pointer group' : ''}`}
                      onClick={() => {
                        if (selectedProduct.galleryImages) {
                          setLightboxImage({
                            imageUrl: selectedProduct.galleryImages[0],
                            images: selectedProduct.galleryImages,
                            currentIndex: 0
                          });
                          setLightboxOpen(true);
                        }
                      }}
                    >
                      <img
                        src={selectedProduct.image}
                        alt={selectedProduct.title}
                        className="absolute inset-0 w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.parentElement.innerHTML = `<div class="w-full h-full bg-gradient-to-br ${selectedProduct.color} flex items-center justify-center text-white/20 text-lg font-light">Product Image</div>`;
                        }}
                      />
                      {selectedProduct.galleryImages && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/10 transition-colors">
                          <div className="bg-white/90 text-gray-900 px-4 py-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 text-sm font-light">
                            View Preview
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className={`aspect-square w-full bg-gradient-to-br ${selectedProduct.color} shadow-xl flex items-center justify-center`}>
                      <div className="text-white/20 text-lg font-light">Product Image</div>
                    </div>
                  )}
                </div>

                {/* Product details */}
                <div>
                  <div className="mb-8">
                    <p className="text-xs text-gray-500 mb-3 uppercase tracking-wider">{selectedProduct.type}</p>
                    <h1 className="text-4xl md:text-5xl font-light mb-3 leading-tight">{selectedProduct.title}</h1>
                    {selectedProduct.subtitle && (
                      <p className="text-xl text-gray-600 font-light mb-8">{selectedProduct.subtitle}</p>
                    )}

                    <div className="text-3xl font-light mb-8">
                      {selectedProduct.type === 'Limited Print' && selectedProduct.sizes ? (
                        `£${selectedProduct.sizes.find(s => s.name === selectedSize)?.price || selectedProduct.price}`
                      ) : selectedProduct.onSale ? (
                        <div className="flex items-center gap-4">
                          <span className="line-through text-2xl text-gray-400">£{selectedProduct.originalPrice}</span>
                          <span className="text-red-600">£{selectedProduct.price}</span>
                        </div>
                      ) : (
                        `£${selectedProduct.price}`
                      )}
                    </div>
                  </div>

                  <p className="text-gray-700 font-light mb-8 text-lg leading-relaxed">
                    {selectedProduct.description}
                  </p>

                  {selectedProduct.type === 'Limited Print' && selectedProduct.sizes && (
                    <div className="mb-8">
                      <label className="block text-base font-light mb-4">Select Size</label>
                      <div className="space-y-3">
                        {selectedProduct.sizes.map((size) => (
                          <button
                            key={size.name}
                            onClick={() => setSelectedSize(size.name)}
                            className={`w-full text-left px-6 py-4 border-2 transition-all ${selectedSize === size.name
                              ? 'border-gray-900 bg-gray-50'
                              : 'border-gray-200 hover:border-gray-400'
                              }`}
                          >
                            <div className="flex justify-between items-center">
                              <span className="font-light text-lg">{size.label}</span>
                              <span className="font-light text-lg">£{size.price}</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mb-8">
                    <label className="block text-base font-light mb-4">Quantity</label>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setCartQuantity(Math.max(1, cartQuantity - 1))}
                        className="w-12 h-12 border-2 border-gray-300 flex items-center justify-center hover:border-gray-900 transition-colors"
                      >
                        <Minus className="w-5 h-5" />
                      </button>
                      <span className="w-16 text-center font-light text-xl">{cartQuantity}</span>
                      <button
                        onClick={() => setCartQuantity(cartQuantity + 1)}
                        className="w-12 h-12 border-2 border-gray-300 flex items-center justify-center hover:border-gray-900 transition-colors"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <button className="w-full bg-gray-900 text-white py-5 hover:bg-gray-700 transition-colors font-light text-lg mb-8 flex items-center justify-center gap-3">
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>

                  <div className="border-t border-gray-200 pt-8">
                    <h3 className="text-base font-light mb-4 uppercase tracking-wider text-gray-600">Product Details</h3>
                    <ul className="space-y-3 text-base text-gray-700 font-light">
                      {selectedProduct.specs.map((spec, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="text-gray-400 mt-1">•</span>
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      }

      {
        currentPage === 'foundation' && (
          <div className="bg-white text-gray-900">
            {/* HEROS SECTION - Full Bleed / Split Layout */}
            <div className="w-full bg-[#FAFAF9] border-b border-gray-100">
              <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 grid lg:grid-cols-2 gap-16 items-center">

                {/* Visual Column - Logo (Doubled Size + Immersive) */}
                <div className="flex justify-center lg:justify-end order-1 lg:order-2">
                  <img
                    src="https://res.cloudinary.com/df1qocyat/image/upload/v1768526160/peter_sanders_foundation_bygfpo.svg"
                    alt="Peter Sanders Foundation"
                    className="w-2/3 md:w-3/4 lg:w-4/5 h-auto opacity-90"
                  />
                </div>

                {/* Text Column - Anchored Left */}
                <div className="space-y-10 text-left order-2 lg:order-1">
                  <div className="space-y-6">
                    <p className="text-sm font-medium tracking-[0.25em] text-gray-500 uppercase pl-1">Past & Present</p>
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-light leading-[1.1] text-gray-900 tracking-tight font-serif">
                      Preserving & Showcasing the Beauty of Islamic Heritage
                    </h1>
                  </div>

                  <div className="w-24 h-px bg-gray-400" />

                  <p className="text-lg md:text-xl font-light leading-loose text-gray-600 max-w-xl">
                    The Peter Sanders Foundation exists to preserve, protect, and share one of the most significant photographic records of Islamic life and culture ever created. Through photography, education, and public access, the Foundation safeguards a visual heritage rooted in dignity, compassion, and continuity.
                  </p>
                </div>

              </div>
            </div>

            {/* Main Content Container - Centered & Breathable */}
            <div className="max-w-4xl mx-auto space-y-32 py-32 px-6">

              {/* Feature Image 1 - Removed per request */}

              {/* Images Speak Where Words Fall Silent - Centered Stack */}
              <section className="text-center space-y-16 max-w-3xl mx-auto">
                <div className="space-y-8">
                  <h2 className="text-3xl font-light tracking-wide">Images Speak Where Words Fall Silent</h2>
                  <p className="text-gray-600 font-light leading-loose text-lg">
                    Photography has the power to communicate meaning where language falls short. For more than half a century, Peter Sanders’ work has captured moments of devotion, daily life, scholarship, and beauty across the Muslim world. These images offer a visual language that transcends borders and speaks to our shared humanity.
                  </p>
                </div>
                <div className="w-full max-w-[1199px] mx-auto shadow-lg relative bg-gray-100 mt-8">
                  <img
                    src="https://res.cloudinary.com/df1qocyat/image/upload/v1768517584/Screenshot_2026-01-15_at_2.30.15_PM_e6dkut.png"
                    alt="Foundation Highlight"
                    className="w-full h-auto object-cover"
                    style={{ aspectRatio: '1199/674' }}
                  />
                </div>
              </section>

              {/* Initiatives Section */}
              <section className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-bold text-center text-blue-900 mb-12">Initiatives</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {[
                    {
                      title: "Grants",
                      description: "Supporting photographers whose work builds understanding across cultures, traditions, faith, identity, and connection."
                    },
                    {
                      title: "Digital Archive",
                      description: "Creating the largest and most influential digital archive of Muslim images, starting with Peter Sanders' collection of 500,000 photographs."
                    },
                    {
                      title: "Masterclass",
                      description: "Preserving and sharing Peter's photography and storytelling expertise through a global online learning platform."
                    },
                    {
                      title: "Exhibition",
                      description: "An immersive experience bringing Peter Sanders' work to life through AR and interactive installations."
                    }
                  ].map((initiative, index) => (
                    <div key={index} className="flex flex-col items-center text-center space-y-4">
                      <div className="w-full aspect-square bg-gray-200 rounded-sm mb-4"></div>
                      <h3 className="text-xl font-bold text-blue-900">{initiative.title}</h3>
                      <p className="text-gray-600 font-light leading-relaxed text-sm">
                        {initiative.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* The Archive Section */}
              <section className="bg-gray-50 p-12 -mx-6 md:-mx-12 rounded-sm space-y-8">
                <div className="max-w-3xl mx-auto text-center space-y-6">
                  <h2 className="text-3xl font-light">The Peter Sanders Archive</h2>
                  <p className="text-gray-600 font-light leading-relaxed text-lg">
                    At the heart of the Foundation is an extraordinary photographic archive spanning over five decades. Beginning in the cultural ferment of the late 1960s and extending across the Islamic world, the archive includes images from Africa, the Middle East, South Asia, and beyond.
                  </p>
                  <p className="text-gray-600 font-light leading-relaxed text-lg">
                    This body of work reflects a lifelong journey of observation and spiritual inquiry, documenting people and places with intimacy and respect. It is not simply a historical record, but a living archive that continues to inform how cultures are seen, understood, and remembered.
                  </p>
                </div>
              </section>

              {/* Feature Image 2 */}
              <div className="grid grid-cols-2 gap-4 h-[50vh]">
                <div className="bg-gray-100 relative overflow-hidden">
                  <img
                    src="https://res.cloudinary.com/df1qocyat/image/upload/v1768517583/Screenshot_2026-01-15_at_2.31.57_PM_fzvuxa.png"
                    alt="Archive 1"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <div className="bg-gray-100 relative overflow-hidden">
                  <img
                    src="https://res.cloudinary.com/df1qocyat/image/upload/v1768517583/Screenshot_2026-01-15_at_2.29.39_PM_hpeqzo.png"
                    alt="Archive 2"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Why Preservation Matters - Centered */}
              <section className="text-center space-y-12 max-w-3xl mx-auto">
                <h2 className="text-3xl font-light tracking-wide">Why Preservation Matters</h2>
                <div className="space-y-8">
                  <p className="text-gray-600 font-light leading-loose text-lg">
                    Much of the archive exists on analogue film created in the 1960s and 1970s. These early materials are inherently fragile and subject to deterioration over time.
                  </p>
                  <p className="text-gray-600 font-light leading-loose text-lg">
                    Without careful preservation, rare and irreplaceable images from early journeys to places such as the Hajj, North and West Africa, the Middle East, and South Asia risk being lost. Preserving this work is an urgent responsibility to history and to future generations.
                  </p>
                </div>
              </section>

              {/* Our Preservation Approach - Centered */}
              <section className="text-center space-y-12 max-w-3xl mx-auto">
                <h2 className="text-3xl font-light tracking-wide">Our Preservation Approach</h2>
                <div className="space-y-8">
                  <p className="text-gray-600 font-light leading-loose text-lg">
                    The Foundation is committed to a careful, methodical approach that honours both the physical materials and their cultural significance.
                  </p>
                  <ul className="space-y-6 pt-6 inline-block text-left mx-auto">
                    {[
                      "Reviewing and cataloguing the full archive to identify priority material",
                      "High-resolution digitisation of original negatives and transparencies",
                      "Creating carefully edited master files with accurate metadata",
                      "Developing an intuitive, searchable digital archive",
                      "Ensuring long-term physical and cloud-based preservation under optimal conditions"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <span className="w-1.5 h-1.5 mt-2.5 bg-gray-400 rounded-full flex-shrink-0" />
                        <span className="text-gray-600 font-light text-lg leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-gray-600 font-light italic pt-8 text-lg">
                    This process allows the archive to be protected, studied, and shared responsibly.
                  </p>
                </div>
              </section>

              {/* Support Section - Updated (No Black Box) */}
              <section className="text-center space-y-8 bg-gray-50 border border-gray-100 p-12 -mx-6 md:-mx-12">
                <div className="max-w-3xl mx-auto space-y-6">
                  <h2 className="text-3xl font-light text-gray-900">Supporting Photographers Bridging Cultures</h2>
                  <p className="text-gray-600 font-light leading-relaxed text-lg">
                    In addition to preserving Peter Sanders’ life’s work, the Foundation is committed to supporting photographers whose work builds understanding across cultures and traditions.
                  </p>
                  <p className="text-gray-600 font-light leading-relaxed">
                    Through grants and annual awards, the Foundation supports photographers who explore themes of faith, identity, heritage, and human connection, particularly those working at the intersection of tradition and the contemporary world. These initiatives are designed to encourage thoughtful, respectful storytelling that challenges stereotypes and builds cultural bridges through visual language.
                  </p>
                  <div className="pt-8">
                    <p className="text-gray-500 font-light italic">
                      By supporting emerging and established photographers, the Foundation helps ensure that new voices continue the work of documenting our shared humanity with depth, integrity, and care.
                    </p>
                  </div>
                </div>
              </section>

              {/* Education, Access & Public Engagement - Standalone */}
              <section className="space-y-8">
                <h2 className="text-3xl font-light">Education, Access & Public Engagement</h2>
                <div className="max-w-3xl space-y-6">
                  <p className="text-gray-600 font-light leading-relaxed text-lg">
                    Preservation is only the beginning. The Foundation exists to bring these images into the world.
                  </p>
                  <p className="text-gray-600 font-light leading-relaxed text-lg">
                    Through exhibitions, lectures, workshops, publications, and educational initiatives, the Foundation fosters deeper understanding of Islamic history, culture, and spirituality. These programs create space for learning, reflection, and dialogue across communities and generations.
                  </p>
                </div>
              </section>

              {/* A Global Vision - Standalone */}
              <section className="space-y-8">
                <h2 className="text-3xl font-light">A Global Vision</h2>
                <div className="max-w-3xl space-y-6">
                  <p className="text-gray-600 font-light leading-relaxed text-lg">
                    Looking ahead, the Foundation aims to expand access to Islamic visual history by building a comprehensive online resource that brings together historic and contemporary images from across the Muslim world.
                  </p>
                  <ul className="space-y-3 pt-2">
                    {[
                      "Expanding the archive to include historically significant collections",
                      "Inviting younger photographers to contribute contemporary perspectives",
                      "Creating a lasting visual resource tracing Islamic life from the earliest days of photography to the present"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <span className="w-1.5 h-1.5 mt-2.5 bg-gray-900 flex-shrink-0" />
                        <span className="text-gray-700 font-light text-lg">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-lg font-light pt-4 border-t border-gray-100 italic">
                    The goal is to ensure this visual heritage remains alive, accessible, and meaningful for generations to come.
                  </p>
                </div>
              </section>

            </div>
          </div>
        )
      }

      {
        currentPage === 'exhibitions' && (
          <div className="pt-24 pb-24">
            {/* Exhibition Gallery Carousel */}
            {/* Exhibition Gallery Carousel */}
            <div className="relative h-[500px] mb-16 overflow-hidden bg-gray-100">
              {exhibitionImages.map((url, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ${index === currentExhibitionSlide ? 'opacity-100' : 'opacity-0'}`}
                >
                  <img
                    src={url}
                    alt={`Exhibition ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
              ))}

              {/* Navigation arrows */}
              <button
                onClick={() => setCurrentExhibitionSlide((prev) => (prev - 1 + exhibitionImages.length) % exhibitionImages.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md p-3 rounded-full text-white transition-all z-10"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              <button
                onClick={() => setCurrentExhibitionSlide((prev) => (prev + 1) % exhibitionImages.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md p-3 rounded-full text-white transition-all z-10"
              >
                <ChevronRight className="w-8 h-8" />
              </button>

              {/* Dots indicators */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
                {exhibitionImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentExhibitionSlide(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${idx === currentExhibitionSlide ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/80'
                      }`}
                  />
                ))}
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-6">
              <div className="mb-16">
                <h1 className="text-4xl md:text-5xl font-light mb-4">Exhibitions</h1>
              </div>

              <div className="grid md:grid-cols-2 gap-16">
                {/* 2026 Section */}
                <div>
                  <h2 className="text-3xl font-light mb-8">2026</h2>

                  <div className="space-y-8">
                    <div>
                      <p className="text-sm text-gray-600 mb-2">February 14 – April 18</p>
                      <h3 className="text-xl font-normal mb-1 underline">Wall House Museum</h3>
                      <p className="text-gray-700">Gustavia, Saint Barthélemy</p>
                      <p className="text-gray-600 italic">Utopia</p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-600 mb-2">January 22 - March 21</p>
                      <h3 className="text-xl font-normal mb-1 underline">Jackson Fine Art</h3>
                      <p className="text-gray-700">Atlanta, US</p>
                      <p className="text-gray-600 italic">Altered Gaze</p>
                    </div>
                  </div>
                </div>

                {/* Additional years can be added here */}
                <div>
                  <h2 className="text-3xl font-light mb-8">2025</h2>

                  <div className="space-y-8">
                    <div>
                      <p className="text-sm text-gray-600 mb-2">October 15 - December 20</p>
                      <h3 className="text-xl font-normal mb-1 underline">Islamic Art Museum</h3>
                      <p className="text-gray-700">Kuala Lumpur, Malaysia</p>
                      <p className="text-gray-600 italic">Sacred Journeys</p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-600 mb-2">June 5 - August 30</p>
                      <h3 className="text-xl font-normal mb-1 underline">British Museum</h3>
                      <p className="text-gray-700">London, UK</p>
                      <p className="text-gray-600 italic">Meetings with Mountains</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      }

      {
        currentPage === 'interviews' && (
          <div className="pt-24 pb-24">
            <div className="max-w-7xl mx-auto px-6">
              <div className="mb-16">
                <h1 className="text-4xl md:text-5xl font-light mb-4">Interviews and Features</h1>
                <p className="text-lg text-gray-600 font-light">
                  Selected interviews, articles, and media appearances
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="border border-gray-200 p-8 hover:border-gray-400 transition-colors cursor-pointer">
                  <p className="text-sm text-gray-500 mb-2">BBC World Service • 2024</p>
                  <h3 className="text-xl font-light mb-4">A Life Behind the Lens</h3>
                  <p className="text-gray-600 font-light mb-4">
                    In-depth conversation about six decades documenting Islamic culture and spirituality
                  </p>
                  <button className="text-sm border-b border-gray-900 pb-1 hover:opacity-70 transition-opacity">
                    Listen to Interview →
                  </button>
                </div>

                <div className="border border-gray-200 p-8 hover:border-gray-400 transition-colors cursor-pointer">
                  <p className="text-sm text-gray-500 mb-2">The Guardian • 2023</p>
                  <h3 className="text-xl font-light mb-4">Capturing Faith Across Continents</h3>
                  <p className="text-gray-600 font-light mb-4">
                    Feature on the new book and reflections on a photographic journey
                  </p>
                  <button className="text-sm border-b border-gray-900 pb-1 hover:opacity-70 transition-opacity">
                    Read Article →
                  </button>
                </div>

                <div className="border border-gray-200 p-8 hover:border-gray-400 transition-colors cursor-pointer">
                  <p className="text-sm text-gray-500 mb-2">Al Jazeera • 2023</p>
                  <h3 className="text-xl font-light mb-4">The Art of Seeing: A Masterclass</h3>
                  <p className="text-gray-600 font-light mb-4">
                    Documentary following Peter's photography workshops across the Muslim world
                  </p>
                  <button className="text-sm border-b border-gray-900 pb-1 hover:opacity-70 transition-opacity">
                    Watch Documentary →
                  </button>
                </div>

                <div className="border border-gray-200 p-8 hover:border-gray-400 transition-colors cursor-pointer">
                  <p className="text-sm text-gray-500 mb-2">Aramco World • 2022</p>
                  <h3 className="text-xl font-light mb-4">When the Mountains Trust You</h3>
                  <p className="text-gray-600 font-light mb-4">
                    Profile exploring Peter's unique approach to spiritual photography
                  </p>
                  <button className="text-sm border-b border-gray-900 pb-1 hover:opacity-70 transition-opacity">
                    Read Profile →
                  </button>
                </div>

                <div className="border border-gray-200 p-8 hover:border-gray-400 transition-colors cursor-pointer">
                  <p className="text-sm text-gray-500 mb-2">National Geographic • 2021</p>
                  <h3 className="text-xl font-light mb-4">Documenting the Silk Road</h3>
                  <p className="text-gray-600 font-light mb-4">
                    Feature story on decades of photographing Central Asian Muslim communities
                  </p>
                  <button className="text-sm border-b border-gray-900 pb-1 hover:opacity-70 transition-opacity">
                    Read Story →
                  </button>
                </div>

                <div className="border border-gray-200 p-8 hover:border-gray-400 transition-colors cursor-pointer">
                  <p className="text-sm text-gray-500 mb-2">TED Talks • 2020</p>
                  <h3 className="text-xl font-light mb-4">Photography as Cultural Bridge</h3>
                  <p className="text-gray-600 font-light mb-4">
                    TEDx talk on using photography to foster understanding between cultures
                  </p>
                  <button className="text-sm border-b border-gray-900 pb-1 hover:opacity-70 transition-opacity">
                    Watch Talk →
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      }

      {
        currentPage === 'contact' && (
          <div className="pt-24 pb-24">
            <div className="max-w-4xl mx-auto px-6">
              <div className="mb-16 text-center">
                <h1 className="text-4xl md:text-5xl font-light mb-4">Contact Us</h1>
                <p className="text-lg text-gray-600 font-light">
                  Get in touch for inquiries, workshops, exhibitions, or print purchases
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12 mb-16">
                <div>
                  <h3 className="text-xl font-light mb-4">General Inquiries</h3>
                  <p className="text-gray-600 font-light mb-2">Email: info@petersanders.com</p>
                  <p className="text-gray-600 font-light">Phone: +44 (0) 20 1234 5678</p>
                </div>

                <div>
                  <h3 className="text-xl font-light mb-4">Workshop Inquiries</h3>
                  <p className="text-gray-600 font-light mb-2">Email: workshops@petersanders.com</p>
                  <p className="text-gray-600 font-light">Learn about The Art of Seeing workshops</p>
                </div>

                <div>
                  <h3 className="text-xl font-light mb-4">Print Sales</h3>
                  <p className="text-gray-600 font-light mb-2">Email: prints@petersanders.com</p>
                  <p className="text-gray-600 font-light">Limited edition fine art prints</p>
                </div>

                <div>
                  <h3 className="text-xl font-light mb-4">Exhibition and Licensing</h3>
                  <p className="text-gray-600 font-light mb-2">Email: exhibitions@petersanders.com</p>
                  <p className="text-gray-600 font-light">Curatorial and licensing requests</p>
                </div>
              </div>

              <div className="bg-gray-50 p-8 rounded-lg">
                <h3 className="text-2xl font-light mb-6">Send us a message</h3>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-light mb-2">Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-light mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-light mb-2">Subject</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none"
                      placeholder="How can we help?"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-light mb-2">Message</label>
                    <textarea
                      rows="6"
                      className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none resize-none"
                      placeholder="Your message..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gray-900 text-white py-4 hover:bg-gray-700 transition-colors font-light"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        )
      }

      {
        lightboxOpen && lightboxImage && (
          <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4" onClick={closeLightbox}>
            <button onClick={closeLightbox} className="absolute top-6 right-6 text-white hover:text-gray-300 transition-colors z-50">
              <X className="w-8 h-8" />
            </button>
            <div className="max-w-5xl max-h-[90vh] relative w-full h-full flex items-center justify-center">
              {lightboxImage.images ? (
                // Carousel Logic for Multiple Images
                <div className="relative w-full h-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
                  <img
                    src={lightboxImage.images[lightboxImage.currentIndex]}
                    alt="Gallery"
                    className="max-w-full max-h-[90vh] object-contain shadow-2xl"
                  />

                  {/* Navigation Buttons for Carousel */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxImage(prev => ({
                        ...prev,
                        currentIndex: (prev.currentIndex - 1 + prev.images.length) % prev.images.length
                      }));
                    }}
                    className="absolute left-4 bg-white/10 hover:bg-white/20 p-3 rounded-full text-white backdrop-blur-sm transition-colors"
                  >
                    <ChevronLeft className="w-8 h-8" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxImage(prev => ({
                        ...prev,
                        currentIndex: (prev.currentIndex + 1) % prev.images.length
                      }));
                    }}
                    className="absolute right-4 bg-white/10 hover:bg-white/20 p-3 rounded-full text-white backdrop-blur-sm transition-colors"
                  >
                    <ChevronRight className="w-8 h-8" />
                  </button>

                  {/* Dots Indicator */}
                  <div className="absolute bottom-4 flex gap-2 justify-center w-full">
                    {lightboxImage.images.map((_, idx) => (
                      <div
                        key={idx}
                        className={`w-2 h-2 rounded-full transition-all ${idx === lightboxImage.currentIndex ? 'bg-white w-4' : 'bg-white/50'}`}
                      />
                    ))}
                  </div>
                </div>
              ) : (
                // Single Image Logic (Existing)
                <>
                  {lightboxImage.imageUrl ? (
                    <img
                      src={lightboxImage.imageUrl}
                      alt={lightboxImage.title || "Gallery Image"}
                      className="max-w-full max-h-[90vh] object-contain shadow-2xl"
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    <div
                      className={`w-[80vw] max-w-4xl aspect-square bg-gradient-to-br ${lightboxImage.color} shadow-2xl`}
                      onClick={(e) => e.stopPropagation()}
                    />
                  )}
                </>
              )}
            </div>
          </div>
        )
      }

      <footer className="bg-gray-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-lg font-light mb-4">Navigate</h3>
              <ul className="space-y-2 text-sm font-light opacity-80">
                <li><button onClick={() => navigateTo('work')} className="hover:opacity-70 transition-opacity">Work</button></li>
                <li><button onClick={() => navigateTo('about')} className="hover:opacity-70 transition-opacity">About</button></li>
                <li><button onClick={() => navigateTo('shop')} className="hover:opacity-70 transition-opacity">Shop</button></li>
                <li><button onClick={() => navigateTo('exhibitions')} className="hover:opacity-70 transition-opacity">Exhibitions</button></li>
                <li><button onClick={() => navigateTo('interviews')} className="hover:opacity-70 transition-opacity">Interviews</button></li>
                <li><button onClick={() => navigateTo('contact')} className="hover:opacity-70 transition-opacity">Contact Us</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-light mb-4">Collections</h3>
              <ul className="space-y-2 text-sm font-light opacity-80">
                {collections.slice(0, 4).map((collection) => (
                  <li key={collection.id}>
                    <button
                      onClick={() => navigateTo('collection', collection)}
                      className="hover:opacity-70 transition-opacity text-left"
                    >
                      {collection.name}
                    </button>
                  </li>
                ))}
                <li className="pt-2">
                  <button
                    onClick={() => navigateTo('work')}
                    className="hover:opacity-70 transition-opacity text-left font-normal"
                  >
                    View All Collections →
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-light mb-4">Shop</h3>
              <ul className="space-y-2 text-sm font-light opacity-80">
                <li><button onClick={() => navigateTo('shop')} className="hover:opacity-70 transition-opacity">Books</button></li>
                <li><button onClick={() => navigateTo('shop')} className="hover:opacity-70 transition-opacity">Fine Art Prints</button></li>
                <li><button onClick={() => navigateTo('shop')} className="hover:opacity-70 transition-opacity">All Products</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-light mb-4">Stay Connected</h3>
              <p className="text-sm font-light opacity-80 mb-4">
                Subscribe to receive updates
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 bg-white/10 border border-white/20 text-white placeholder-white/50 text-sm focus:outline-none focus:border-white/40"
                />
                <button className="bg-white text-gray-900 px-6 py-2 text-sm hover:bg-gray-200 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-sm font-light opacity-60">
            <p>© 2026 Peter Sanders Photography. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div >
  );
};

export default PeterSandersWebsite;