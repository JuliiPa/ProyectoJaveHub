"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Sidebar } from "@/components/layout/sidebar"
import { RepositoriesGrid } from "@/components/repositories/repositories-grid"
import { SearchBar } from "@/components/repositories/search-bar"
import { CreateRepositoryModal } from "@/components/repositories/create-repository-modal"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { ForumsSection } from "@/components/forums/forums-section"
import { MyRepositoriesSection } from "@/components/repositories/my-repositories-section"

export function Dashboard() {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [activeView, setActiveView] = useState<"repositories" | "forums" | "my-repositories">("repositories")
  const [repositories, setRepositories] = useState([
    {
      id: 1,
      name: "Cálculo I - Semestre 2024-2",
      description: "Repositorio colaborativo con apuntes, parciales y soluciones",
      subject: "Cálculo I",
      owner: "María García",
      materialCount: 24,
      memberCount: 18,
      createdAt: "2024-09-15",
      tags: ["Matemáticas", "Parciales"],
    },
    {
      id: 2,
      name: "Programación Orientada a Objetos",
      description: "Proyectos, talleres y ejercicios de POO en Java",
      subject: "POO",
      owner: "Carlos López",
      materialCount: 35,
      memberCount: 42,
      createdAt: "2024-08-20",
      tags: ["Programación", "Java"],
    },
    {
      id: 3,
      name: "Termodinámica - 2024",
      description: "Apuntes de clase, problemas resueltos y simulaciones",
      subject: "Física",
      owner: "Juan Rodríguez",
      materialCount: 18,
      memberCount: 12,
      createdAt: "2024-09-05",
      tags: ["Física", "Ciencias"],
    },
  ])

  const handleCreateRepository = (data: {
    name: string
    description: string
    subject: string
  }) => {
    const newRepository = {
      id: repositories.length + 1,
      name: data.name,
      description: data.description,
      subject: data.subject,
      owner: "Tu Nombre",
      materialCount: 0,
      memberCount: 1,
      createdAt: new Date().toISOString().split("T")[0],
      tags: [],
    }
    setRepositories([newRepository, ...repositories])
    setShowCreateModal(false)
  }

  const filteredRepositories = repositories.filter(
    (repo) =>
      repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repo.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repo.owner.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-6 py-8">
            {/* Hero Section */}
            <div className="mb-12">
              <h1 className="text-4xl font-bold text-foreground mb-2">Bienvenido a JaveHub</h1>
              <p className="text-lg text-muted-foreground">Red académica colaborativa exclusiva para Javerianos</p>
            </div>

            <div className="flex gap-4 mb-8 border-b border-border">
              <Button
                onClick={() => setActiveView("repositories")}
                variant={activeView === "repositories" ? "default" : "ghost"}
                className={
                  activeView === "repositories"
                    ? "bg-primary text-primary-foreground border-b-2 border-primary rounded-none"
                    : "text-muted-foreground hover:text-foreground rounded-none border-b-2 border-transparent"
                }
              >
                Explorar Repositorios
              </Button>
              <Button
                onClick={() => setActiveView("my-repositories")}
                variant={activeView === "my-repositories" ? "default" : "ghost"}
                className={
                  activeView === "my-repositories"
                    ? "bg-primary text-primary-foreground border-b-2 border-primary rounded-none"
                    : "text-muted-foreground hover:text-foreground rounded-none border-b-2 border-transparent"
                }
              >
                Mis Repositorios
              </Button>
              <Button
                onClick={() => setActiveView("forums")}
                variant={activeView === "forums" ? "default" : "ghost"}
                className={
                  activeView === "forums"
                    ? "bg-primary text-primary-foreground border-b-2 border-primary rounded-none"
                    : "text-muted-foreground hover:text-foreground rounded-none border-b-2 border-transparent"
                }
              >
                Foros
              </Button>
            </div>

            {/* Repositories View */}
            {activeView === "repositories" && (
              <div>
                {/* Search and Create Section */}
                <div className="flex flex-col md:flex-row gap-4 mb-8 items-center justify-between">
                  <div className="flex-1 w-full">
                    <SearchBar
                      value={searchQuery}
                      onChange={setSearchQuery}
                      placeholder="Buscar repositorios por nombre, materia o profesor..."
                    />
                  </div>
                  <Button
                    onClick={() => setShowCreateModal(true)}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 whitespace-nowrap"
                  >
                    <Plus className="w-5 h-5" />
                    Crear Repositorio
                  </Button>
                </div>

                {/* Repositories Grid */}
                <div>
                  <h2 className="text-2xl font-semibold text-foreground mb-6">Repositorios Disponibles</h2>
                  <RepositoriesGrid repositories={filteredRepositories} />
                </div>
              </div>
            )}

            {/* My Repositories View */}
            {activeView === "my-repositories" && <MyRepositoriesSection />}

            {/* Forums View */}
            {activeView === "forums" && (
              <div>
                <div className="flex gap-4 mb-8 border-b border-border">
                  <Button
                    onClick={() => setActiveView("repositories")}
                    variant="ghost"
                    className="text-muted-foreground hover:text-foreground rounded-none border-b-2 border-transparent"
                  >
                    Explorar Repositorios
                  </Button>
                  <Button
                    onClick={() => setActiveView("my-repositories")}
                    variant="ghost"
                    className="text-muted-foreground hover:text-foreground rounded-none border-b-2 border-transparent"
                  >
                    Mis Repositorios
                  </Button>
                  <Button
                    onClick={() => setActiveView("forums")}
                    variant="default"
                    className="bg-primary text-primary-foreground border-b-2 border-primary rounded-none"
                  >
                    Foros
                  </Button>
                </div>
                <ForumsSection />
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Create Repository Modal */}
      {showCreateModal && (
        <CreateRepositoryModal onClose={() => setShowCreateModal(false)} onCreate={handleCreateRepository} />
      )}
    </div>
  )
}
