$(document).ready(function(){

    
    $(".div_transacao").html(`
        
           

                  <div class="container py-3 my-4" style="margin-top: 70px!important;">

                        <!-- 🔍 Barra de pesquisa -->
                        <input type="text" class="form-control mb-3" placeholder="Pesquisar transação...">

                        <!-- 📌 Abas -->
                       <ul class="nav nav-pills mb-3 d-flex gap-2" role="tablist">
  
                            <li class="nav-item flex-fill">
                                <button class="nav-link w-100 active"
                                        data-bs-toggle="pill"
                                        data-bs-target="#todos">
                                Todos
                                </button>
                            </li>

                            <li class="nav-item flex-fill">
                                <button class="nav-link w-100"
                                        data-bs-toggle="pill"
                                        data-bs-target="#depositos">
                                Depósitos
                                </button>
                            </li>

                            <li class="nav-item flex-fill">
                                <button class="nav-link w-100"
                                        data-bs-toggle="pill"
                                        data-bs-target="#levantamentos">
                                Levantamentos
                                </button>
                            </li>

                        </ul>


                        <!-- 📄 Conteúdo das abas -->
                        <div class="tab-content">

                            <!-- TODOS -->
                            <div class="tab-pane fade show active" id="todos">

                            <!-- Depósito -->
                            <div class="card mb-2">
                                <div class="card-body p-3 d-flex justify-content-between">
                                <div>
                                    <span class="badge badge-dep">Depósito</span>
                                    <div class="fw-semibold">João Manuel</div>
                                    <small class="text-muted">12/01/2026 • 09:45</small>
                                </div>
                                <div class="text-end">
                                    <div class="fw-bold text-success">+ 50.000 Kz</div>
                                    <small class="text-success">Concluído</small>
                                </div>
                                </div>
                            </div>

                            <!-- Levantamento -->
                            <div class="card mb-2">
                                <div class="card-body p-3 d-flex justify-content-between">
                                <div>
                                    <span class="badge badge-lev">Levantamento</span>
                                    <div class="fw-semibold">Ana Paulo</div>
                                    <small class="text-muted">12/01/2026 • 10:10</small>
                                </div>
                                <div class="text-end">
                                    <div class="fw-bold text-danger">- 20.000 Kz</div>
                                    <small class="text-danger">Concluído</small>
                                </div>
                                </div>
                            </div>

                            </div>

                            <!-- DEPÓSITOS -->
                            <div class="tab-pane fade" id="depositos">

                            <div class="card mb-2">
                                <div class="card-body p-3 d-flex justify-content-between">
                                <div>
                                    <span class="badge badge-dep">Depósito</span>
                                    <div class="fw-semibold">Carlos Neto</div>
                                    <small class="text-muted">12/01/2026 • 11:02</small>
                                </div>
                                <div class="text-end">
                                    <div class="fw-bold text-success">+ 10.000 Kz</div>
                                    <small class="text-success">Concluído</small>
                                </div>
                                </div>
                            </div>

                            </div>

                            <!-- LEVANTAMENTOS -->
                            <div class="tab-pane fade" id="levantamentos">

                            <div class="card mb-2">
                                <div class="card-body p-3 d-flex justify-content-between">
                                <div>
                                    <span class="badge badge-lev">Levantamento</span>
                                    <div class="fw-semibold">Maria Costa</div>
                                    <small class="text-muted">12/01/2026 • 12:20</small>
                                </div>
                                <div class="text-end">
                                    <div class="fw-bold text-danger">- 15.000 Kz</div>
                                    <small class="text-danger">Concluído</small>
                                </div>
                                </div>
                            </div>

                            </div>

                        </div>

                </div>




             
               
             
        
        
        `)


})