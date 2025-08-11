import ProductList from "@/components/product-list"

export default function Home() {
    return (
        <main className="min-h-screen bg-background">
            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <header className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">Discover products</h1>
                        <p className="text-sm text-muted-foreground">Search, filter, sort, and quick-view details.</p>
                    </div>
                </header>
                <ProductList />
            </section>
        </main>
    )
}
