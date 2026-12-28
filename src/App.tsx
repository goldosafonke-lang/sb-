import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ScrollShowcase } from './components/ScrollShowcase';
import { TriptychShowcase } from './components/TriptychShowcase';
import { CollectionSection } from './components/CollectionSection';
import { LuxuryGiftingSection } from './components/LuxuryGiftingSection';
import { BespokeGrillzAtelier } from './components/BespokeGrillzAtelier';
import { PrivateCircleSection } from './components/PrivateCircleSection';
import { BespokeModal } from './components/BespokeModal';
import { BagDrawer, BagItem } from './components/BagDrawer';
import { ContactFooter } from './components/ContactFooter';
import { CollectionCategory, JewelleryPiece } from './data/catalog';

const BAG_STORAGE_KEY = 'sb_diamonds_bag_v1';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CollectionCategory>('All');
  const [heroVisible, setHeroVisible] = useState(true);
  const [bespokeOpen, setBespokeOpen] = useState(false);
  const [bespokePreselect, setBespokePreselect] = useState<string | undefined>(undefined);
  const [bagOpen, setBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<BagItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(BAG_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as BagItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // ignore storage errors
    }
  }, [bagItems]);

  const scrollToElement = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavigateHome = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleExploreJewelry = useCallback(() => {
    setActiveCategory('All');
    scrollToElement('collection');
  }, [scrollToElement]);

  const handleShopStuds = useCallback(() => {
    setActiveCategory('Signature Studs');
    scrollToElement('collection');
  }, [scrollToElement]);

  const handleSelectCategory = useCallback(
    (category: CollectionCategory) => {
      setActiveCategory(category);
      scrollToElement('collection');
    },
    [scrollToElement]
  );

  const handleOpenBespoke = useCallback((preselect?: string) => {
    setBespokePreselect(preselect);
    setBespokeOpen(true);
  }, []);

  const handleNavigateContact = useCallback(() => {
    scrollToElement('contact');
  }, [scrollToElement]);

  const handleAddToBag = useCallback((piece: JewelleryPiece) => {
    setBagItems((prev) => {
      const existing = prev.find((item) => item.piece.id === piece.id);
      if (existing) {
        return prev.map((item) =>
          item.piece.id === piece.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { piece, qty: 1 }];
    });
  }, []);

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.piece.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setBagItems((prev) => prev.filter((item) => item.piece.id !== id));
  }, []);

  const handleClearBag = useCallback(() => {
    setBagItems([]);
  }, []);

  const bagCount = bagItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navbar
        visibleOnHero={heroVisible}
        bagCount={bagCount}
        onNavigateHome={handleNavigateHome}
        onNavigateCollection={handleExploreJewelry}
        onOpenBespoke={() => handleOpenBespoke()}
        onNavigateContact={handleNavigateContact}
        onOpenBag={() => setBagOpen(true)}
      />

      <main>
        <ScrollShowcase
          onExploreJewelry={handleExploreJewelry}
          onOpenBespoke={() => handleOpenBespoke('Custom Grillz')}
          onShopStuds={handleShopStuds}
          onHeroVisibilityChange={setHeroVisible}
        />

        <TriptychShowcase
          onSelectCategory={handleSelectCategory}
          onOpenBespoke={handleOpenBespoke}
        />

        <CollectionSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onAddToBag={handleAddToBag}
          onOpenBespoke={handleOpenBespoke}
        />

        <LuxuryGiftingSection
          onDiscoverGifting={() => handleOpenBespoke('Luxury Gifting Presentation')}
        />

        <BespokeGrillzAtelier
          onRequestQuote={() => handleOpenBespoke('Custom Grillz')}
        />

        <PrivateCircleSection />
      </main>

      <ContactFooter
        onNavigateHome={handleNavigateHome}
        onNavigateCollection={handleExploreJewelry}
        onOpenBespoke={() => handleOpenBespoke()}
      />

      <BespokeModal
        open={bespokeOpen}
        preselectedPiece={bespokePreselect}
        onClose={() => setBespokeOpen(false)}
      />

      <BagDrawer
        open={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClear={handleClearBag}
      />
    </div>
  );
}
