$(document).ready(function(){
    
    $(".div_perfil").html(`
        
        
        <div class="container">

               
                <!-- Card Perfil -->
                <div class="card shadow-sm mb-3" style="margin-top: 50px;">
                    <div class="card-body text-center">
                    <i class="bi bi-person-circle fs-1 text-primary"></i>
                    <h6 class="fw-bold mt-2 mb-0">Agente Mercado Central</h6>
                    <small class="text-muted">ID: AG-1023</small>

                    <div class="row mt-3">
                        <div class="col-6">
                        <small class="text-muted">Estado</small>
                        <div class="fw-semibold text-success">Ativo</div>
                        </div>
                        <div class="col-6">
                        <small class="text-muted">Tipo</small>
                        <div class="fw-semibold">Agente</div>
                        </div>
                    </div>
                    </div>
                </div>

                <!-- Dados do Agente -->
                <div class="card shadow-sm mb-3">
                    <div class="card-body">
                    <h6 class="fw-bold mb-3">Dados do Agente</h6>

                    <div class="d-flex justify-content-between mb-2">
                        <span class="text-muted">Nome</span>
                        <span class="fw-semibold">Pedro Manuel</span>
                    </div>

                    <div class="d-flex justify-content-between mb-2">
                        <span class="text-muted">Telefone</span>
                        <span class="fw-semibold">+244 923 456 789</span>
                    </div>

                    <div class="d-flex justify-content-between mb-2">
                        <span class="text-muted">Local</span>
                        <span class="fw-semibold">Mercado Central</span>
                    </div>

                    <div class="d-flex justify-content-between">
                        <span class="text-muted">Saldo do Agente</span>
                        <span class="fw-bold text-primary">AOA 150.000</span>
                    </div>
                    </div>
                </div>

                <!-- Ações -->
                <div class="card shadow-sm">
                    <div class="list-group list-group-flush">

                    <a href="#" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                        <span><i class="bi bi-receipt me-2"></i>Histórico de Transações</span>
                        <i class="bi bi-chevron-right"></i>
                    </a>

                    <a href="#" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                        <span><i class="bi bi-wallet2 me-2"></i>Fecho de Caixa</span>
                        <i class="bi bi-chevron-right"></i>
                    </a>

                    <a href="#" class="list-group-item list-group-item-action text-danger d-flex justify-content-between align-items-center bt_terminar_sessao">
                        <span><i class="bi bi-box-arrow-right me-2"></i>Terminar Sessão</span>
                        <i class="bi bi-chevron-right"></i>
                    </a>

                    </div>
                </div>

            </div>
        
        
        `)



        $(".bt_terminar_sessao").click(function(e){
            
            $(".div_login").removeClass("d-none");
             $(".painel_login").removeClass("d-none");
            $(".painel_menu").addClass("d-none");
            window.location.reload();
            

        });
})